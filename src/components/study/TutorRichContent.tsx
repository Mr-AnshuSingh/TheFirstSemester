'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, GitBranch, ListOrdered, Network } from 'lucide-react';
import { KatexText, SafeMarkdownText } from './KatexRenderer';

type VisualBlockType = 'flowchart' | 'mindmap' | 'timeline' | 'diagram';

interface ParsedSegment {
  kind: 'markdown' | VisualBlockType;
  content: string;
}

const VISUAL_FENCE_RE = /```(flowchart|mindmap|timeline|diagram)\r?\n([\s\S]*?)```/gi;

function splitVisualSegments(raw: string): ParsedSegment[] {
  const segments: ParsedSegment[] = [];
  let lastIndex = 0;
  VISUAL_FENCE_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = VISUAL_FENCE_RE.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      const textChunk = raw.slice(lastIndex, match.index).trim();
      if (textChunk) {
        segments.push({ kind: 'markdown', content: textChunk });
      }
    }
    const kind = match[1].toLowerCase() as VisualBlockType;
    const body = match[2].trim();
    if (body) {
      segments.push({ kind, content: body });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < raw.length) {
    const tail = raw.slice(lastIndex).trim();
    if (tail) {
      segments.push({ kind: 'markdown', content: tail });
    }
  }

  return segments.length > 0 ? segments : [{ kind: 'markdown', content: raw }];
}

const FlowchartBlock: React.FC<{ content: string }> = ({ content }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const chains = useMemo(() => {
    return content
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) =>
        line
          .split(/\s*(?:->|→|=>)\s*/)
          .map((node) => node.replace(/^\[|\]$/g, '').trim())
          .filter(Boolean)
      )
      .filter((nodes) => nodes.length > 0);
  }, [content]);

  if (chains.length === 0) return null;

  let globalCounter = 0;

  return (
    <div className="my-3 p-3.5 rounded-xl bg-paper2/70 border border-ink/25 space-y-2.5 overflow-x-auto">
      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-accentTeal uppercase tracking-wider">
        <GitBranch className="w-3.5 h-3.5 shrink-0" />
        <span>Interactive Process Flowchart</span>
      </div>
      <div className="space-y-2.5">
        {chains.map((nodes, rowIdx) => (
          <div key={rowIdx} className="flex flex-wrap items-center gap-2">
            {nodes.map((node, nodeIdx) => {
              const currentIdx = globalCounter++;
              const isSelected = activeIdx === currentIdx;
              return (
                <React.Fragment key={nodeIdx}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(isSelected ? null : currentIdx)}
                    className={`px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-sans text-left transition break-words max-w-full ${
                      isSelected
                        ? 'bg-ink text-paper border-ink shadow-sm'
                        : 'bg-paper text-ink border-ink/30 hover:bg-gold/20'
                    }`}
                  >
                    <KatexText htmlOrText={node} />
                  </button>
                  {nodeIdx < nodes.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-accentRed shrink-0" aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

interface MindMapBranch {
  label: string;
  children: string[];
}

const MindmapBlock: React.FC<{ content: string }> = ({ content }) => {
  const { root, branches } = useMemo(() => {
    const lines = content
      .split('\n')
      .map((raw) => ({ indent: raw.search(/\S|$/), text: raw.trim() }))
      .filter((l) => l.text.length > 0 && !/^mindmap$/i.test(l.text));

    if (lines.length === 0) {
      return { root: 'Concept Map', branches: [] as MindMapBranch[] };
    }

    const rootLine = lines[0].text.replace(/^[-*]\s*/, '');
    const rest = lines.slice(1);
    const baseIndent = rest.length > 0 ? Math.min(...rest.map((r) => r.indent)) : 0;
    const grouped: MindMapBranch[] = [];

    for (const item of rest) {
      const clean = item.text.replace(/^[-*]\s*/, '');
      if (item.indent <= baseIndent || grouped.length === 0) {
        grouped.push({ label: clean, children: [] });
      } else {
        grouped[grouped.length - 1].children.push(clean);
      }
    }

    return { root: rootLine, branches: grouped };
  }, [content]);

  return (
    <div className="my-3 p-3.5 rounded-xl bg-paper2/70 border border-ink/25 space-y-3">
      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-accentTeal uppercase tracking-wider">
        <Network className="w-3.5 h-3.5 shrink-0" />
        <span>Concept Mind Map</span>
      </div>

      <div className="flex justify-center">
        <div className="px-4 py-1.5 rounded-full bg-ink text-paper text-sm font-bold font-sans text-center shadow-sm">
          <KatexText htmlOrText={root} />
        </div>
      </div>

      {branches.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {branches.map((branch, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-paper border border-ink/25 space-y-1.5 min-w-0"
            >
              <div className="text-xs sm:text-sm font-bold text-accentRed font-sans break-words">
                <KatexText htmlOrText={branch.label} />
              </div>
              {branch.children.length > 0 && (
                <ul className="space-y-1 pl-3 border-l-2 border-ink/20">
                  {branch.children.map((child, cIdx) => (
                    <li key={cIdx} className="text-xs sm:text-sm text-ink/90 font-sans break-words">
                      <KatexText htmlOrText={child} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TimelineBlock: React.FC<{ content: string }> = ({ content }) => {
  const events = useMemo(() => {
    return content
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line, i) => {
        const parts = line.split('|').map((p) => p.trim());
        if (parts.length >= 2) {
          return { label: parts[0], detail: parts.slice(1).join(' — ') };
        }
        return { label: `Step ${i + 1}`, detail: line };
      });
  }, [content]);

  if (events.length === 0) return null;

  return (
    <div className="my-3 p-3.5 rounded-xl bg-paper2/70 border border-ink/25 space-y-2.5">
      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-accentTeal uppercase tracking-wider">
        <ListOrdered className="w-3.5 h-3.5 shrink-0" />
        <span>Step-by-Step Timeline</span>
      </div>
      <div className="space-y-2.5 border-l-2 border-accentTeal/40 pl-3 ml-1">
        {events.map((ev, idx) => (
          <div key={idx} className="relative space-y-0.5">
            <span
              className="absolute -left-[18px] top-1.5 w-2.5 h-2.5 rounded-full bg-accentTeal border border-paper"
              aria-hidden="true"
            />
            <div className="text-xs font-mono font-bold text-accentRed break-words">
              <KatexText htmlOrText={ev.label} />
            </div>
            <div className="text-xs sm:text-sm text-ink/90 font-sans break-words">
              <KatexText htmlOrText={ev.detail} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TutorRichContent: React.FC<{ content: string; className?: string }> = ({
  content,
  className = '',
}) => {
  const segments = useMemo(() => splitVisualSegments(content), [content]);

  return (
    <div className={`space-y-2 ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'flowchart' || seg.kind === 'diagram') {
          if (seg.kind === 'diagram' && !seg.content.includes('->') && !seg.content.includes('→')) {
            return <MindmapBlock key={idx} content={seg.content} />;
          }
          return <FlowchartBlock key={idx} content={seg.content} />;
        }
        if (seg.kind === 'mindmap') {
          return <MindmapBlock key={idx} content={seg.content} />;
        }
        if (seg.kind === 'timeline') {
          return <TimelineBlock key={idx} content={seg.content} />;
        }
        return <SafeMarkdownText key={idx} content={seg.content} />;
      })}
    </div>
  );
};
