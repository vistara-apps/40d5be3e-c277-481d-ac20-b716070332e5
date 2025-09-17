import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GHO Navigator',
  description: 'Your effortless guide to GHO borrowing, spending, and rewards.',
  openGraph: {
    title: 'GHO Navigator',
    description: 'Your effortless guide to GHO borrowing, spending, and rewards.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GHO Navigator',
    description: 'Your effortless guide to GHO borrowing, spending, and rewards.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
