import type { Metadata } from 'next';
import { Archivo, Instrument_Serif } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import { ShellProviders } from '@/components/layout/ShellProviders';
import { Footer } from '@/components/footer/Footer';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AFTERHOURS® — 22:00 to 06:00',
  description:
    'Independent streetwear publication and ecommerce flagship following one night from 22:00 Dusk to 06:00 Dawn.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ShellProviders>
          {children}
          <Footer />
        </ShellProviders>
      </body>
    </html>
  );
}
