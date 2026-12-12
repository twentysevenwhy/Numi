import type { Preview } from '@storybook/react';

import { ThemeProvider } from '@emotion/react';

import { theme } from '../src/app/styles/theme';
import { GlobalStyles } from '../src/app/styles/GlobalStyles.tsx';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Story />
      </ThemeProvider>
    ),
  ],

  parameters: {
    actions: {
      argTypesRegex: '^on[A-Z].*',
    },

    controls: {
      expanded: true,
    },

    backgrounds: {
      disable: true,
    },

    layout: 'fullscreen',
  },

  tags: ['autodocs'],
};

export default preview;
