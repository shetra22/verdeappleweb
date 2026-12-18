import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VERDÉ | Nature, Bottled to Perfection',
  description:
    'Discover the pure taste of premium apple juice. Experience freshness through the VERDÉ cinematic product experience.',
  keywords: [
    'VERDÉ',
    'premium apple juice',
    'luxury beverage',
    'orchard reserve',
    'cold pressed apple',
  ],
  openGraph: {
    title: 'VERDÉ | Nature, Bottled to Perfection',
    description:
      'Discover the pure taste of premium apple juice. Experience freshness through the VERDÉ cinematic product experience.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B2419',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="bg-black text-white overflow-x-clip antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
