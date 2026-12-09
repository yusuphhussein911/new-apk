import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  title: 'Arithmetic Calculator',
  description: 'A simple calculator for addition, subtraction, multiplication, and division.',
};

export const viewport: Viewport = {
  themeColor: '#161a21',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-background ${geistSans.variable} ${geistMono.variable}`} style={{ colorScheme: 'dark' }}>
      <body>{children}</body>
    </html>
  );
}
