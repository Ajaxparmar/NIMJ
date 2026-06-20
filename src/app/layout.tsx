// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import "./globals.css";
import AuthProvider from '@/components/providers/Providers';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'International Journal of Information Management',
    template: '%s | IJIM',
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
      { url: '/logo.jpg', type: 'image/jpeg', sizes: 'any' },
    ],
    shortcut: [
      { url: '/logo.jpg', type: 'image/jpeg' },
    ],
    apple: [
      { url: '/logo.jpg', type: 'image/jpeg' },
    ],
  },

  openGraph: {
    title: 'International Journal of Information Management',
    description:
      'Exploring International Journal of Information Management through Multidisciplinary research',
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
        {/* Explicit link tags as fallback for all browsers */}
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <link rel="shortcut icon" href="/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/logo.jpg" />
      </head>

      <body className={`${inter.className} antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}