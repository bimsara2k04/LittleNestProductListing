import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { MobileBottomNav } from '@/components/MobileBottomNav';

export const metadata: Metadata = {
  title: 'LittleNest — Product Browsing',
  description:
    'Discover and explore thousands of products. Search, filter by category, save favourites and dive into detailed product pages.',
  openGraph: {
    title: 'LittleNest — Product Browsing',
    description: 'Browse thousands of products with a sleek, modern interface.',
    type: 'website',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Providers>
          {children}
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
