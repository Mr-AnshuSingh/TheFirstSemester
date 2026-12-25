import { NextRequest } from 'next/server';

/**
 * Sliding-window & distributed rate limiter for API endpoints.
 * Uses Upstash Redis REST API (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`)
 * across serverless instances when configured, with bounded in-memory fallback.
 */

interface RateLimitRecord {
  timestamps: number[];
}

const MAX_MEMORY_ENTRIES = 10000;
const rateLimitStore = new Map<string, RateLimitRecord>();
let warnedMissingRedisInProd = false;

// Clean up old entries periodically to prevent memory leaks (every 5 minutes)
if (typeof setInterval !== 'undefined') {
  const timer = setInterval(() => {
    const now = Date.now();
    const keysToDelete: string[] = [];
    rateLimitStore.forEach((record: RateLimitRecord, key: string) => {
      record.timestamps = record.timestamps.filter((t: number) => now - t < 300000);
      if (record.timestamps.length === 0) {
        keysToDelete.push(key);
      }
    });
    for (let i = 0; i < keysToDelete.length; i++) {
      rateLimitStore.delete(keysToDelete[i]);
    }
  }, 300000);
  if (typeof timer.unref === 'function') {
    timer.unref();
  }
}

export interface RateLimitOptions {
  windowMs?: number; // Default: 60,000 ms (1 minute)
  maxRequests?: number; // Default: 15 requests per window
  keyPrefix?: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetSeconds: number;
  backend?: 'upstash' | 'memory';
}

/**
 * Extracts a bounded client IP identifier from Vercel / proxy headers.
 */
export function getClientIp(req: NextRequest): string {
  const raw =
    req.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('cf-connecting-ip')?.trim() ||
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip')?.trim() ||
    '127.0.0.1';
  return raw.slice(0, 64) || '127.0.0.1';
}

/**
 * Synchronous bounded in-memory sliding-window check (used in tests and fallback).
 */
export function checkRateLimit(
  clientIp: string,
  options: RateLimitOptions = {}
): RateLimitResult {
  const windowMs = options.windowMs ?? 60000;
  const maxRequests = options.maxRequests ?? 15;
  const key = options.keyPrefix ? `${options.keyPrefix}:${clientIp}` : clientIp;
  const now = Date.now();

  const record = rateLimitStore.get(key) ?? { timestamps: [] };
  record.timestamps = record.timestamps.filter((t: number) => now - t < windowMs);

  if (record.timestamps.length >= maxRequests) {
    const oldest = record.timestamps[0] || now;
    const resetSeconds = Math.ceil((oldest + windowMs - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      resetSeconds: Math.max(1, resetSeconds),
      backend: 'memory',
    };
  }

  // Bound store size against spoofed-IP memory pressure
  if (!rateLimitStore.has(key) && rateLimitStore.size >= MAX_MEMORY_ENTRIES) {
    const firstKey = rateLimitStore.keys().next().value;
    if (firstKey !== undefined) rateLimitStore.delete(firstKey);
  }

  record.timestamps.push(now);
  rateLimitStore.set(key, record);

  return {
    allowed: true,
    remaining: maxRequests - record.timestamps.length,
    resetSeconds: Math.ceil(windowMs / 1000),
    backend: 'memory',
  };
}

/**
 * Distributed rate limiter for Vercel serverless APIs using Upstash Redis REST API.
 * Falls back to bounded in-memory enforcement (never silently disables limiting).
 */
export async function checkRateLimitDistributed(
  clientIp: string,
  options: RateLimitOptions = {}
): Promise<RateLimitResult> {
  const windowMs = options.windowMs ?? 60000;
  const maxRequests = options.maxRequests ?? 15;
  const prefix = options.keyPrefix || 'api';

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!redisUrl || !redisToken) {
    if (process.env.VERCEL_ENV === 'production' && !warnedMissingRedisInProd) {
      warnedMissingRedisInProd = true;
      console.warn(
        '[RateLimit] UPSTASH_REDIS_REST_URL/TOKEN not set in production; using per-instance memory limiter.'
      );
    }
    return checkRateLimit(clientIp, options);
  }

  const bucket = Math.floor(Date.now() / windowMs);
  const redisKey = `rl:${prefix}:${clientIp}:${bucket}`;
  const ttlMs = windowMs + 5000;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1500);

  try {
    const res = await fetch(`${redisUrl.replace(/\/+$/, '')}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redisToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', redisKey],
        ['PEXPIRE', redisKey, String(ttlMs), 'NX'],
        ['PTTL', redisKey],
      ]),
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!res.ok) {
      console.warn('[RateLimit] Upstash REST returned HTTP', res.status, '- falling back to memory limiter.');
      return checkRateLimit(clientIp, options);
    }

    const payload = (await res.json()) as Array<{ result?: number; error?: string }>;
    const count = Number(payload?.[0]?.result ?? 0);
    const pttl = Number(payload?.[2]?.result ?? windowMs);
    if (!Number.isFinite(count) || count <= 0) {
      return checkRateLimit(clientIp, options);
    }

    const resetSeconds = Math.max(1, Math.ceil((pttl > 0 ? pttl : windowMs) / 1000));
    if (count > maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetSeconds,
        backend: 'upstash',
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - count),
      resetSeconds,
      backend: 'upstash',
    };
  } catch (err) {
    console.warn('[RateLimit] Upstash REST unreachable - falling back to memory limiter:', String(err));
    return checkRateLimit(clientIp, options);
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Helper to reset in-memory rate limits (useful for test suites)
 */
export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}
