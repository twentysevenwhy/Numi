import { Global, css } from '@emotion/react';

export const GlobalStyles = () => (
  <Global
    styles={(theme) => css`
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      html {
        min-width: 320px;
        scroll-behavior: smooth;
      }

      body {
        margin: 0;
        min-height: 100vh;

        background: ${theme.colors.background};
        color: ${theme.colors.text};

        font-family: ${theme.typography.fontFamily.primary};
        font-size: ${theme.typography.fontSize.md};

        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      button,
      input,
      textarea,
      select {
        font: inherit;
      }

      button {
        cursor: pointer;
      }

      button:disabled {
        cursor: not-allowed;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      img,
      svg {
        display: block;
        max-width: 100%;
      }

      ::selection {
        background: ${theme.colors.primary};
        color: #fff;
      }
    `}
  />
);
