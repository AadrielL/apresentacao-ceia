export type ToolId =
  | 'git'
  | 'gitlab'
  | 'terminal'
  | 'markdown'
  | 'gemini'
  | 'openai'
  | 'json'
  | 'xml'
  | 'python'
  | 'docker'
  | 'compose'
  | 'postgresql'
  | 'pandas'
  | 'sqlalchemy'
  | 'wsl'
  | 'pgadmin'
  | 'oulad'
  | 'scholar'
  | 'sbc'
  | 'nlp'
  | 'wikicfp';

export interface ToolItem {
  id: ToolId;
  label: string;
}

export interface CardData {
  id: string;
  tag: string;
  title: string;
  highlightBadge?: string;
  summary: string;
  bullets: string[];
}

export interface TerminalBlockData {
  title: string;
  cwd: string;
  command: string;
  output: string;
}

export interface SlideData {
  id: number;
  layout?: 'cover' | 'standard';
  sprintBadge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  stageLabels: [string, string, string];
  tools: ToolItem[];
  cards: [CardData, CardData, CardData];
  terminal: TerminalBlockData;
  speakerNotes: string;
}
