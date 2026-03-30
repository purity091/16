
export interface InfographicPoint {
  id: string;
  icon: string;
  text: string;
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

export interface SlideData {
  id: string;
  backgroundImage: string;
  speakerImage: string;
  logoImage?: string;
  speakerName: string;
  speakerTitle: string;
  mainTitle: string;
  highlightText: string;
  points: InfographicPoint[];
  eventTitle: string;
  eventDate: string;
  footerLogos: string[];
  customCss?: string;
  theme: ThemeConfig; // نظام الألوان الجديد
}

export enum IconType {
  TRADE = 'TRADE',
  PARTNERSHIP = 'PARTNERSHIP',
  GROWTH = 'GROWTH',
  AGRICULTURE = 'AGRICULTURE',
  INVESTMENT = 'INVESTMENT',
  STRATEGY = 'STRATEGY'
}

export const ICON_MAP: Record<string, string> = {
  TRADE: '🤝',
  PARTNERSHIP: '🔗',
  GROWTH: '📈',
  AGRICULTURE: '🌱',
  INVESTMENT: '💰',
  STRATEGY: '⚙️',
  ENERGY: '⚡',
  TECH: '💻',
  HEALTH: '🏥',
  EDUCATION: '🎓',
  TRANSPORT: '🚛',
  ENVIRONMENT: '🌍'
};

export const PRESET_THEMES: Record<string, ThemeConfig> = {
  'كحلي المستثمر': {
    primary: '#0B1118',
    secondary: '#00E5FF',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFD700'
  },
  'الأحمر الصيني': {
    primary: '#B91C1C',
    secondary: '#FACC15',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFFFFF'
  },
  'سيان الابتكار': {
    primary: '#0891B2',
    secondary: '#0B1118',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFD700'
  },
  'فوشيا التحليل': {
    primary: '#DB2777',
    secondary: '#1E40AF',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFFFFF'
  },
  'برتقالي الحركة': {
    primary: '#EA580C',
    secondary: '#0B1118',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFD700'
  },
  'لايم النمو': {
    primary: '#65A30D',
    secondary: '#1D4ED8',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFFFFF'
  },
  'بنفسجي العمق': {
    primary: '#7C3AED',
    secondary: '#00E5FF',
    background: '#FFFFFF',
    text: '#FFFFFF',
    accent: '#FFD700'
  },
  'الوضع الداكن': {
    primary: '#0F172A',
    secondary: '#2DD4BF',
    background: '#020617',
    text: '#FFFFFF',
    accent: '#FFD700'
  }
};
