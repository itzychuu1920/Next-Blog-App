import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BlogVerse - Modern Blog Platform',
  description: 'Discover thought-provoking articles, insights, and stories from creative minds around the world.',
  keywords: 'blog, articles, technology, design, lifestyle, business',
  authors: [{ name: 'BlogVerse Squad' }],
  creator: 'BlogVerse',
  publisher: 'BlogVerse',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://blogVerse.vercel.app',
    title: 'BlogVerse - Modern Blog Platform',
    description: 'Discover thought-provoking articles, insights, and stories from creative minds around the world.',
    siteName: 'BlogVerse',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BlogVerse - Modern Blog Platform',
    description: 'Discover thought-provoking articles, insights, and stories from creative minds around the world.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}