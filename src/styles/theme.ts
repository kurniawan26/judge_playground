export const lightTheme = {
  mode: 'light' as 'light' | 'dark',
  bg: {
    primary: '#f8f8fc',
    secondary: '#ffffff',
    tertiary: '#f0f0f8',
    overlay: 'rgba(0,0,0,0.4)',
  },
  surface: {
    default: '#ffffff',
    raised: '#ffffff',
    sunken: '#f0f0f8',
  },
  border: {
    default: '#e2e2ee',
    strong: '#c8c8e0',
    focus: '#6366f1',
  },
  text: {
    primary: '#1a1a2e',
    secondary: '#4b5563',
    muted: '#9ca3af',
    inverse: '#ffffff',
  },
  accent: {
    primary: '#6366f1',
    primaryHover: '#4f46e5',
    success: '#10b981',
    successBg: '#ecfdf5',
    warning: '#f59e0b',
    warningBg: '#fffbeb',
    danger: '#ef4444',
    dangerBg: '#fef2f2',
    info: '#3b82f6',
    infoBg: '#eff6ff',
  },
  difficulty: {
    easy: '#10b981',
    easyBg: '#ecfdf5',
    medium: '#f59e0b',
    mediumBg: '#fffbeb',
    hard: '#ef4444',
    hardBg: '#fef2f2',
  },
  shadow: {
    sm: '0 1px 3px rgba(0,0,0,0.08)',
    md: '0 4px 12px rgba(0,0,0,0.10)',
    lg: '0 8px 24px rgba(0,0,0,0.12)',
  },
  font: {
    sans: "'Inter', -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', monospace",
    display: "'Syne', sans-serif",
  },
};

export const darkTheme: typeof lightTheme = {
  mode: 'dark',
  bg: {
    primary: '#0d0d14',
    secondary: '#111118',
    tertiary: '#1a1a24',
    overlay: 'rgba(0,0,0,0.6)',
  },
  surface: {
    default: '#111118',
    raised: '#1a1a24',
    sunken: '#0a0a10',
  },
  border: {
    default: '#2a2a3a',
    strong: '#3a3a4a',
    focus: '#818cf8',
  },
  text: {
    primary: '#e2e8f0',
    secondary: '#94a3b8',
    muted: '#475569',
    inverse: '#0d0d14',
  },
  accent: {
    primary: '#818cf8',
    primaryHover: '#6366f1',
    success: '#34d399',
    successBg: 'rgba(52,211,153,0.1)',
    warning: '#fbbf24',
    warningBg: 'rgba(251,191,36,0.1)',
    danger: '#f87171',
    dangerBg: 'rgba(248,113,113,0.1)',
    info: '#60a5fa',
    infoBg: 'rgba(96,165,250,0.1)',
  },
  difficulty: {
    easy: '#34d399',
    easyBg: 'rgba(52,211,153,0.1)',
    medium: '#fbbf24',
    mediumBg: 'rgba(251,191,36,0.1)',
    hard: '#f87171',
    hardBg: 'rgba(248,113,113,0.1)',
  },
  shadow: {
    sm: '0 1px 3px rgba(0,0,0,0.3)',
    md: '0 4px 12px rgba(0,0,0,0.4)',
    lg: '0 8px 24px rgba(0,0,0,0.5)',
  },
  font: {
    sans: "'Inter', -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', monospace",
    display: "'Syne', sans-serif",
  },
};

export type AppTheme = typeof lightTheme;