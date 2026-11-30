export type SlideTheme = 'dark' | 'light';

export type SpeakerGroup =
  | 'Capa'
  | 'Arthur'
  | 'Karyne'
  | 'Adriel'
  | 'Rayssa'
  | 'KaryneAgente'
  | 'Kenneth';

export type CalloutTone = 'mint' | 'coral' | 'teal' | 'terracotta' | 'periwinkle';

export interface CalloutBar {
  tone: CalloutTone;
  text: string;
}

export interface SimpleCard {
  eyebrow: string;
  title: string;
  body: string;
  subnote?: string;
  dashed?: boolean;
  codeTitle?: boolean;
  commandLabel?: string;
  paragraphs?: string[];
  groupedItems?: { eyebrow: string; body: string }[];
  bigStatement?: { darkText: string; accentText: string };
  stackedTerms?: string[];
}

export interface BaseSlide {
  id: number;
  theme: SlideTheme;
  speakerGroup: SpeakerGroup;
  eyebrow?: string;
  title: string;
  footerLeft: string;
}

export interface CoverSlide extends BaseSlide {
  layout: 'cover';
  titleBreakLines: [string, string, string];
  subtitle: string;
  integrantes: string;
}

export interface CardsRowSlide extends BaseSlide {
  layout: 'cards-row';
  columns: 2 | 3 | 4 | 5;
  subtitle?: string;
  topAccent?: 'teal' | 'mint' | 'none';
  cards: SimpleCard[];
  callout?: CalloutBar;
}

export interface SplitHighlightSlide extends BaseSlide {
  layout: 'split-highlight';
  leftVariant: 'key-idea' | 'flow-pills' | 'cfp-stamp' | 'postgres-cylinder' | 'cfp-big';
  leftEyebrow?: string;
  leftHeading?: string;
  leftLines?: string[];
  leftFlowPills?: string[];
  rightHeading: string;
  rightSubtext?: string;
  rightSubnote?: string;
  rightChecks: string[];
}

export interface ComparisonSlide extends BaseSlide {
  layout: 'comparison';
  leftLabel: string;
  leftPrompt: string;
  leftOutput: string;
  rightLabel: string;
  rightPrompt: string;
  rightOutput: string;
  bottomNote: string;
}

export interface QrCenterSlide extends BaseSlide {
  layout: 'qr-center';
  url: string;
}

export interface QrSplitSlide extends BaseSlide {
  layout: 'qr-split';
  url: string;
  sections: {
    heading: string;
    body: string;
    boldSuffix?: string;
  }[];
  ethicalNote: string;
}

export interface EditorialTextSlide extends BaseSlide {
  layout: 'editorial-text';
  paragraphs: string[];
}

export interface TwoColumnBarsSlide extends BaseSlide {
  layout: 'two-column-bars';
  columns: [
    {
      barTone: CalloutTone;
      eyebrow: string;
      heading: string;
      paragraphs?: string[];
      bullets?: { label?: string; text: string }[];
    },
    {
      barTone: CalloutTone;
      eyebrow: string;
      heading: string;
      paragraphs?: string[];
      bullets?: { label?: string; text: string }[];
    },
  ];
}

export interface AgentFormulaSlide extends BaseSlide {
  layout: 'agent-formula';
  tokens: string[];
  resultToken: string;
  taglineBefore: string;
  taglineAccent: string;
  taglineAfter: string;
  callout: CalloutBar;
}

export interface ReactCirclesSlide extends BaseSlide {
  layout: 'react-circles';
  circles: [
    { letter: string; label: string; sub: string; tone: 'teal' | 'terracotta' | 'periwinkle' },
    { letter: string; label: string; sub: string; tone: 'teal' | 'terracotta' | 'periwinkle' },
    { letter: string; label: string; sub: string; tone: 'teal' | 'terracotta' | 'periwinkle' },
  ];
}

export interface OrbitalDomainsSlide extends BaseSlide {
  layout: 'orbital-domains';
  centerTitle: string;
  centerSub: string;
  satellites: string[];
  callout: CalloutBar;
}

export interface DemoCaseItem {
  number: string;
  type: string;
  query: string;
  expectedOutcome: string;
  tagTone: 'mint' | 'coral' | 'periwinkle';
}

export interface DemoCasesSlide extends BaseSlide {
  layout: 'demo-cases';
  subtitle: string;
  cases: [DemoCaseItem, DemoCaseItem, DemoCaseItem];
  callout: CalloutBar;
}

export interface ConclusionRefsSlide extends BaseSlide {
  layout: 'conclusion-refs';
  summaryCards: SimpleCard[];
  references: string[];
  closingMessage: string;
}

export interface SectionDividerSlide extends BaseSlide {
  layout: 'section-divider';
  titleLines: string[];
}

export interface SingleCardSlide extends BaseSlide {
  layout: 'single-card';
  subtitle?: string;
  showDash?: boolean;
  cardText: string;
  boldHighlight?: string;
  callout?: CalloutBar;
}

export interface SplitCardsBulletsSlide extends BaseSlide {
  layout: 'split-cards-bullets';
  leftBullets: string[];
  rightEyebrow: string;
  rightBody: string;
}

export interface StatementMarkSlide extends BaseSlide {
  layout: 'statement-mark';
  statement: string;
  mark: string;
  authorTag: string;
}

export interface CodeTreeSlide extends BaseSlide {
  layout: 'code-tree';
  blocks: { heading: string; lines: string[] }[];
}

export interface Grid2x2Slide extends BaseSlide {
  layout: 'grid-2x2';
  cards: [SimpleCard, SimpleCard, SimpleCard];
  summaryLines: string[];
}

export type DeckSlide =
  | CoverSlide
  | CardsRowSlide
  | SplitHighlightSlide
  | ComparisonSlide
  | QrCenterSlide
  | QrSplitSlide
  | EditorialTextSlide
  | TwoColumnBarsSlide
  | AgentFormulaSlide
  | ReactCirclesSlide
  | OrbitalDomainsSlide
  | DemoCasesSlide
  | ConclusionRefsSlide
  | SectionDividerSlide
  | SingleCardSlide
  | SplitCardsBulletsSlide
  | StatementMarkSlide
  | CodeTreeSlide
  | Grid2x2Slide;
