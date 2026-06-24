// app/layout.tsx
import type { Metadata } from 'next';
import "./globals.css";
import AuthProvider from '@/components/providers/Providers';

export const metadata: Metadata = {
  title: {
    default: 'The National Medical Journal of India',
    template: '%s | NMJI',
  },
  description:
    'Exploring new possibilities in knowledge, culture and management within the broader context of the nature and future of organizations and their impact on society.',
  keywords: [
    'Managements',
    'Business',
    'Commerce',
    'Accounting',
    'HRM',
    'multidisciplinary research',
    'academic journal',
    'peer-reviewed',
    'open access',
  ],
  authors: [{ name: 'Sciencedirect' }],

  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },

  openGraph: {
    title: 'The National Medical Journal of India',
    description:
      'The National Medical Journal of India publishes peer-reviewed research in health and general medicine.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
      </head>

      <body className="antialiased [font-family:Arial,Helvetica,sans-serif]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
