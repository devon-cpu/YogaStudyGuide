import React from 'react';

const OPPOSITION_CONNECTORS = /\b(while|simultaneously|as you .{3,30} also)\b/i;

const ACTION_A_PATTERNS = [
  /\b(lift(?:ing)?)\b/gi,
  /\b(reach(?:ing)?)\b/gi,
  /\b(lengthen(?:ing)?)\b/gi,
  /\b(rise|rising)\b/gi,
  /\b(extend(?:ing)?)\b/gi,
  /\b(broaden(?:ing)?)\b/gi,
  /\b(open(?:ing)?)\b/gi,
  /\b(spin(?:ning)?)\b/gi,
  /\b(roll(?:ing)?)\b/gi,
  /\b(draw(?:ing)?)\b/gi,
];

const ACTION_B_PATTERNS = [
  /\b(press(?:ing)?)\b/gi,
  /\b(drop(?:ping)?)\b/gi,
  /\b(ground(?:ing)?)\b/gi,
  /\b(root(?:ing)?)\b/gi,
  /\b(firm(?:ing)?)\b/gi,
  /\b(anchor(?:ing)?)\b/gi,
  /\b(release|releasing)\b/gi,
  /\b(engage|engaging)\b/gi,
  /\b(tuck(?:ing)?)\b/gi,
];

const DIRECTION_A = [
  /\b(up(?:ward)?)\b/gi,
  /\b(forward)\b/gi,
  /\b(away)\b/gi,
  /\b(towards the ceiling)\b/gi,
];

const DIRECTION_B = [
  /\b(down(?:ward)?)\b/gi,
  /\b(back)\b/gi,
  /\b(towards the (?:floor|mat|ground))\b/gi,
];

interface HighlightSpan {
  start: number;
  end: number;
  type: 'action-a' | 'action-b';
}

function findMatches(text: string, patterns: RegExp[], type: 'action-a' | 'action-b'): HighlightSpan[] {
  const spans: HighlightSpan[] = [];
  for (const pattern of patterns) {
    const re = new RegExp(pattern.source, pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = re.exec(text)) !== null) {
      spans.push({ start: match.index, end: match.index + match[0].length, type });
    }
  }
  return spans;
}

function mergeOverlaps(spans: HighlightSpan[]): HighlightSpan[] {
  if (spans.length === 0) return [];
  const sorted = [...spans].sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: HighlightSpan[] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    if (sorted[i].start < last.end) {
      last.end = Math.max(last.end, sorted[i].end);
    } else {
      merged.push(sorted[i]);
    }
  }
  return merged;
}

export function isOppositionalCue(cue: string): boolean {
  return OPPOSITION_CONNECTORS.test(cue);
}

export function highlightCue(cue: string): React.ReactNode {
  if (!isOppositionalCue(cue)) {
    return cue;
  }

  const allSpans = [
    ...findMatches(cue, ACTION_A_PATTERNS, 'action-a'),
    ...findMatches(cue, DIRECTION_A, 'action-a'),
    ...findMatches(cue, ACTION_B_PATTERNS, 'action-b'),
    ...findMatches(cue, DIRECTION_B, 'action-b'),
  ];

  if (allSpans.length < 2) {
    return cue;
  }

  const hasA = allSpans.some(s => s.type === 'action-a');
  const hasB = allSpans.some(s => s.type === 'action-b');
  if (!hasA || !hasB) {
    return cue;
  }

  const merged = mergeOverlaps(allSpans);
  const parts: React.ReactNode[] = [];
  let lastEnd = 0;

  for (let i = 0; i < merged.length; i++) {
    const span = merged[i];
    if (span.start > lastEnd) {
      parts.push(cue.slice(lastEnd, span.start));
    }
    const className = span.type === 'action-a'
      ? 'font-semibold text-info'
      : 'font-semibold text-warning';
    parts.push(
      <span key={i} className={className}>
        {cue.slice(span.start, span.end)}
      </span>
    );
    lastEnd = span.end;
  }

  if (lastEnd < cue.length) {
    parts.push(cue.slice(lastEnd));
  }

  return <>{parts}</>;
}

export function countOppositionalCues(cues: string[]): number {
  return cues.filter(isOppositionalCue).length;
}
