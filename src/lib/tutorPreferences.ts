export type TutorLanguage = 'auto' | 'english' | 'hindi' | 'hinglish';
export type TutorDepth = 'auto' | 'quick' | 'simple' | 'detailed' | 'advanced' | 'exam';
export type TutorFormatStyle = 'auto' | 'paragraphs' | 'bullets' | 'table' | 'formulas' | 'notes';
export type TutorVisualMode = 'auto' | 'with_visuals' | 'text_only';

export interface TutorPreferences {
  language: TutorLanguage;
  depth: TutorDepth;
  style: TutorFormatStyle;
  visuals: TutorVisualMode;
}

export const DEFAULT_TUTOR_PREFERENCES: TutorPreferences = {
  language: 'auto',
  depth: 'auto',
  style: 'auto',
  visuals: 'auto',
};

export const TUTOR_PREFS_STORAGE_KEY = 'thefirstsemester.ai_tutor_prefs.v1';

export type VisualKind = 'flowchart' | 'mindmap' | 'timeline' | 'diagram';

export interface ResolvedTutorDirectives {
  language: TutorLanguage;
  depth: TutorDepth;
  style: TutorFormatStyle;
  visualMode: 'on_request' | 'include' | 'none';
  requestedVisualKind: VisualKind | null;
  noBullets: boolean;
  noHeadings: boolean;
  onlyRequestedArtifact: boolean;
  explicitOverrides: string[];
}

export function sanitizeTutorPreferences(raw?: Partial<TutorPreferences> | null): TutorPreferences {
  const validLang: TutorLanguage[] = ['auto', 'english', 'hindi', 'hinglish'];
  const validDepth: TutorDepth[] = ['auto', 'quick', 'simple', 'detailed', 'advanced', 'exam'];
  const validStyle: TutorFormatStyle[] = ['auto', 'paragraphs', 'bullets', 'table', 'formulas', 'notes'];
  const validVisual: TutorVisualMode[] = ['auto', 'with_visuals', 'text_only'];

  return {
    language: raw?.language && validLang.includes(raw.language) ? raw.language : 'auto',
    depth: raw?.depth && validDepth.includes(raw.depth) ? raw.depth : 'auto',
    style: raw?.style && validStyle.includes(raw.style) ? raw.style : 'auto',
    visuals: raw?.visuals && validVisual.includes(raw.visuals) ? raw.visuals : 'auto',
  };
}

/**
 * Resolves final formatting directives for a question.
 * Explicit instructions in the user's question ALWAYS override saved preferences.
 */
export function resolveEffectiveFormatDirectives(
  question: string,
  preferences?: Partial<TutorPreferences> | null
): ResolvedTutorDirectives {
  const prefs = sanitizeTutorPreferences(preferences);
  const q = question.toLowerCase();
  const explicitOverrides: string[] = [];

  // 1. Language (explicit prompt wins over saved pref)
  let language: TutorLanguage = prefs.language;
  if (/[\u0900-\u097F]/.test(question) || /\b(in\s+hindi|hindi\s+me|hindi\s+mein)\b/.test(q)) {
    language = 'hindi';
    explicitOverrides.push('language:hindi');
  } else if (/\bhinglish\b/.test(q)) {
    language = 'hinglish';
    explicitOverrides.push('language:hinglish');
  } else if (/\b(in\s+english|simple\s+english|plain\s+english)\b/.test(q)) {
    language = 'english';
    explicitOverrides.push('language:english');
  }

  // 2. Hard formatting prohibitions (explicit prompt always respected)
  const noBullets = /\b(no\s+bullet|without\s+bullet|avoid\s+bullet|no\s+list)\b/.test(q);
  const noHeadings = /\b(no\s+heading|without\s+heading|no\s+section|paragraph\s+only|in\s+paragraphs?)\b/.test(q);
  const onlyRequestedArtifact = /\b(only\s+(?:a\s+)?(?:comparison\s+)?table|only\s+formulas?|formulas?\s+only|just\s+the\s+table|just\s+formulas?)\b/.test(q);

  if (noBullets) explicitOverrides.push('no-bullets');
  if (noHeadings) explicitOverrides.push('no-headings');

  // 3. Depth
  let depth: TutorDepth = prefs.depth;
  if (/\b(short|brief|quick\s+answer|one\s+line|tl;dr|concise|make\s+it\s+short)\b/.test(q)) {
    depth = 'quick';
    explicitOverrides.push('depth:quick');
  } else if (/\b(simple|beginner|easy\s+words?|layman|eli5|basic\s+intuition)\b/.test(q)) {
    depth = 'simple';
    explicitOverrides.push('depth:simple');
  } else if (/\b(advanced|rigorous|deep\s+dive|formal\s+proof)\b/.test(q)) {
    depth = 'advanced';
    explicitOverrides.push('depth:advanced');
  } else if (/\b(detailed|explain\s+everything|comprehensive|in\s+detail|full\s+notes?)\b/.test(q)) {
    depth = 'detailed';
    explicitOverrides.push('depth:detailed');
  } else if (/\b(exam\s+prep|marking\s+scheme|full\s+marks|7-mark|14-mark|4-mark|viva|endsem|midsem)\b/.test(q)) {
    depth = 'exam';
    explicitOverrides.push('depth:exam');
  }

  // 4. Presentation style
  let style: TutorFormatStyle = prefs.style;
  if (/\b(comparison\s+table|only\s+(?:a\s+)?table|in\s+(?:a\s+)?table|tabular|table\s+format)\b/.test(q)) {
    style = 'table';
    explicitOverrides.push('style:table');
  } else if (/\b(only\s+formulas?|formulas?\s+only|equations?\s+only|formula\s+sheet)\b/.test(q)) {
    style = 'formulas';
    explicitOverrides.push('style:formulas');
  } else if (noBullets || noHeadings) {
    style = 'paragraphs';
    explicitOverrides.push('style:paragraphs');
  } else if (/\b(engineering\s+notes|structured\s+notes|study\s+notes)\b/.test(q)) {
    style = 'notes';
    explicitOverrides.push('style:notes');
  } else if (/\b(bullet\s+points?|key\s+points|in\s+bullets)\b/.test(q)) {
    style = 'bullets';
    explicitOverrides.push('style:bullets');
  }

  // 5. Visuals (only when requested or user explicitly enabled Include Diagrams; text-only overrides)
  let requestedVisualKind: VisualKind | null = null;
  if (/\b(mind\s*map|mindmap)\b/.test(q)) {
    requestedVisualKind = 'mindmap';
  } else if (/\b(flow\s*chart|flowchart|process\s+flow|algorithm\s+flow)\b/.test(q)) {
    requestedVisualKind = 'flowchart';
  } else if (/\b(timeline|chronolog|evolution)\b/.test(q)) {
    requestedVisualKind = 'timeline';
  } else if (/\b(diagram|sketch|draw|visual|illustration)\b/.test(q)) {
    requestedVisualKind = 'diagram';
  }

  let visualMode: 'on_request' | 'include' | 'none' =
    prefs.visuals === 'text_only'
      ? 'none'
      : prefs.visuals === 'with_visuals'
      ? 'include'
      : 'on_request';

  if (/\b(no\s+diagram|without\s+diagram|text\s+only|no\s+visual|no\s+figure)\b/.test(q)) {
    visualMode = 'none';
    requestedVisualKind = null;
    explicitOverrides.push('visuals:none');
  } else if (requestedVisualKind) {
    visualMode = 'include';
    explicitOverrides.push(`visuals:${requestedVisualKind}`);
  }

  return {
    language,
    depth,
    style,
    visualMode,
    requestedVisualKind,
    noBullets,
    noHeadings,
    onlyRequestedArtifact,
    explicitOverrides,
  };
}

export function hasCustomTutorPreferences(prefs: TutorPreferences): boolean {
  return (
    prefs.language !== 'auto' ||
    prefs.depth !== 'auto' ||
    prefs.style !== 'auto' ||
    prefs.visuals !== 'auto'
  );
}
