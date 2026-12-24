import type { Metadata } from 'next';
import { Bebas_Neue, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { EasterEggs } from '@/components/EasterEggs';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import './globals.css';

const ibmSans = IBM_Plex_Sans({
  variable: '--font-ibm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const ibmMono = IBM_Plex_Mono({
  variable: '--font-ibm-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

const bebas = Bebas_Neue({
  variable: '--font-bebas',
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://when-is-it-coming.vercel.app'),
  title: {
    default: 'When Is It Coming?',
    template: '%s · When Is It Coming?',
  },
  description: 'Track when fast-food and restaurant brands open in your country and city, with logos, countdowns, maps, and menu comparisons.',
  openGraph: {
    title: 'When Is It Coming?',
    description: 'See which brands are already nearby, which ones are still on the way, and how the same menu changes by country.',
    type: 'website',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${ibmSans.variable} ${ibmMono.variable} ${bebas.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
        <SiteFooter />
        <EasterEggs />
      </body>
    </html>
  );
}
