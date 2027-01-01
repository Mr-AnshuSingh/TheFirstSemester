import type { Metadata, Viewport } from 'next';
import './globals.css';
import 'katex/dist/katex.min.css';
import { Inter, Caveat, Fraunces, IBM_Plex_Mono } from 'next/font/google';
import { ServiceWorkerRegistration } from '@/components/pwa/ServiceWorkerRegistration';
import { ThemeProvider, THEME_INIT_SCRIPT } from '@/components/theme/ThemeProvider';

const inter = Inter({
  subsets: ['latin', 'latin-ext', 'greek'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://the-first-semester.vercel.app'),
  title: 'The First Semester',
  description:
    'Interactive 3D notebook study platform for B.Tech Mathematics & Computing (Semester I) at LNJPIT Chapra. 100% offline-first with KaTeX derivations and AI tutor.',
  manifest: '/manifest.webmanifest',
  verification: {
    google: '0TQ3zHtUiV_tcnYGUeMC6MzdgQN3KThEQWeinAx-zhk',
  },
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/logo.png', sizes: '512x512', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/logo.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/logo.svg'],
  },
  openGraph: {
    title: 'The First Semester',
    description:
      'Interactive 3D study companion for B.Tech Mathematics & Computing at LNJPIT Chapra. Syllabus notes, KaTeX formulas, and multimodal AI tutor.',
    url: 'https://the-first-semester.vercel.app',
    siteName: 'The First Semester',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'The First Semester Application Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'The First Semester',
    description:
      'Student study companion for B.Tech Mathematics & Computing at LNJPIT Chapra.',
    images: ['/logo.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'The First Semester',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f0e1',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${caveat.variable} ${fraunces.variable} ${ibmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className={`${inter.className} font-sans bg-paper text-ink antialiased`}>
        <ServiceWorkerRegistration />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
