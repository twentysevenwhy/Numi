/* oxlint-disable import/no-unassigned-import */
import '@emotion/react';

export const theme = {
  colors: {
    primary: '#6C63FF',
    primaryHover: '#574FE5',

    background: '#FFFFFF',
    backgroundSecondary: '#F7F7FA',

    surface: '#FFFFFF',

    text: '#20202A',
    textSecondary: '#777785',

    border: '#E8E8EF',

    success: '#22A06B',
    warning: '#E6A23C',
    danger: '#E5484D',
  },

  typography: {
    fontFamily: {
      primary: "'Inter', sans-serif",
      heading: "'Inter', sans-serif",
    },

    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      md: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '2rem',
    },
  },

  spacing: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
  },

  radius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },

  shadows: {
    sm: '0 1px 2px rgb(0 0 0 / 5%)',
    md: '0 4px 12px rgb(0 0 0 / 8%)',
    lg: '0 8px 24px rgb(0 0 0 / 12%)',
  },

  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '1280px',
  },

  transitions: {
    fast: '150ms ease',
    normal: '250ms ease',
    slow: '350ms ease',
  },
} as const;

export type AppTheme = typeof theme;

declare module '@emotion/react' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface Theme extends AppTheme {}
}
