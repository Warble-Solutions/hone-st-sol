import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import BrochureModalProvider from '@/components/BrochureModalProvider';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  applicationName: 'Hone ST Solutions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-action-orange selection:text-white">
        <BrochureModalProvider>{children}</BrochureModalProvider>
      </body>
    </html>
  );
}
