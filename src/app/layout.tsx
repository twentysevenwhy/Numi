import type { Metadata } from 'next';

import { AppProviders } from './providers';
import { EmotionRegistry } from './providers/EmotionRegistry';

export const metadata: Metadata = {
  title: {
    default: 'Paint Companion',
    template: '%s | Paint Companion',
  },
  description: 'Your digital companion for paint-by-numbers projects.',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <EmotionRegistry>
          <AppProviders>{children}</AppProviders>
        </EmotionRegistry>
      </body>
    </html>
  );
}
