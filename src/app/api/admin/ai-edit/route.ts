import { NextRequest, NextResponse } from 'next/server';
import { canEditSubject, getAdminContext } from '@/lib/adminAuth';
import { getBaselineEntity } from '@/lib/contentOverrides';
import { checkRateLimitDistributed, getClientIp } from '@/lib/rateLimit';
import { aiEditRequestSchema, validateEntityPayload } from '@/lib/validations/admin';

export const runtime = 'nodejs';
export const maxDuration = 45;

export async function POST(req: NextRequest) {
  const { authUser, member } = await getAdminContext(req);
  if (!authUser) {
    return NextResponse.json({ ok: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (!member) {
    return NextResponse.json({ ok: false, error: 'Admin role required.' }, { status: 403 });
  }

  const clientIp = getClientIp(req);
  const rateLimit = await checkRateLimitDistributed(`${member.id}:${clientIp}`, {
    windowMs: 60000,
    maxRequests: 15,
    keyPrefix: 'admin-ai-edit',
  });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Rate limit reached. Wait ${rateLimit.resetSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = aiEditRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid AI edit request.' },
      { status: 400 }
    );
  }

  const { subjectId, entityType, entityKey, instruction, currentContent } = parsed.data;

  if (!canEditSubject(member, subjectId)) {
    return NextResponse.json(
      { ok: false, error: 'Permission denied: you can only use AI edit within your assigned subject.' },
      { status: 403 }
    );
  }

  const baseline = getBaselineEntity(subjectId, entityType, entityKey);
  if (!baseline) {
    return NextResponse.json({ ok: false, error: 'Syllabus item not found.' }, { status: 404 });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: 'GEMINI_API_KEY is not configured on the server.' },
      { status: 503 }
    );
  }

  const systemPrompt = [
    `You are an Academic Content Editor helping a B.Tech Semester I faculty member update study material for "${baseline.label}".`,
    `Return ONLY valid JSON with exactly two keys:`,
    `1. "summary": short 1-sentence description of what changed (max 180 chars).`,
    `2. "updated": an object matching the EXACT keys and value types of CURRENT_CONTENT.`,
    `Rules:`,
    `- Keep mathematical formulas in standard KaTeX ($...$ or $$...$$) without raw HTML tags.`,
    `- Keep all array fields as string arrays and keep Quiz "options" length = 4 and "answer" integer 0..3.`,
    `- Only apply what the teacher asked for; preserve accurate B.Tech engineering facts.`,
  ].join('\n');

  const userPrompt = JSON.stringify({
    entityType,
    label: baseline.label,
    teacherInstruction: instruction,
    CURRENT_CONTENT: currentContent,
  });

  try {
    const modelsToTry = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
    let rawText = '';
    let lastStatus = 502;

    for (const modelName of modelsToTry) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
            },
            signal: controller.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 3000,
                responseMimeType: 'application/json',
              },
            }),
          }
        );
        lastStatus = res.status;
        if (res.ok) {
          const data = await res.json();
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (typeof candidateText === 'string' && candidateText.trim()) {
            rawText = candidateText.trim();
            break;
          }
        }
      } catch {
        // try next fallback model
      } finally {
        clearTimeout(timer);
      }
    }

    if (!rawText) {
      return NextResponse.json(
        { ok: false, error: `AI editor upstream returned HTTP ${lastStatus} or empty output.` },
        { status: 502 }
      );
    }

    const aiJson = JSON.parse(rawText);
    const validated = validateEntityPayload(entityType, aiJson?.updated);
    if (!validated.success) {
      return NextResponse.json(
        {
          ok: false,
          error: `AI output did not match schema: ${validated.error.issues[0]?.message || 'invalid format'}`,
        },
        { status: 422 }
      );
    }

    const summary =
      typeof aiJson?.summary === 'string' && aiJson.summary.trim().length >= 3
        ? aiJson.summary.trim().slice(0, 240)
        : instruction.slice(0, 240);

    return NextResponse.json({
      ok: true,
      summary,
      proposed: validated.data,
    });
  } catch (err) {
    console.error('Admin AI edit error:', err);
    return NextResponse.json(
      { ok: false, error: 'AI edit timed out or failed to produce valid JSON.' },
      { status: 500 }
    );
  }
}
