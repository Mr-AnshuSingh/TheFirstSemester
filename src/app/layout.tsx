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
  title: 'The First Semester · LNJPIT Chapra B.Tech Sem I in 3D',
  description:
    'Interactive 3D & 2D notebook study platform for B.Tech Mathematics & Computing (Semester I) at LNJPIT Chapra (BEU). 8 subjects, 43 units, 291 topics, KaTeX derivations, quizzes, and AI unit tutor. Maintained by Mr-AnshuSingh.',
  keywords: [
    'The First Semester',
    'thefirstsemester',
    'LNJPIT Chapra',
    'BEU Semester 1',
    'Bihar Engineering University',
    'B.Tech Semester I',
    'Mathematics and Computing',
    'BEEE',
    'Engineering Physics',
    'Engineering Mathematics I',
    'Introduction to AI',
    'CFET',
    'UHV',
    'PPS Lab',
    'Essence of Indian Constitution',
    '3D engineering notes',
    'AI unit tutor',
    'Mr-AnshuSingh',
  ],
  authors: [{ name: 'Mr-AnshuSingh', url: 'https://github.com/Mr-AnshuSingh' }],
  creator: 'Mr-AnshuSingh',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'The First Semester',
              alternateName: ['The First Semester LNJPIT', 'LNJPIT Sem 1 3D'],
              url: 'https://the-first-semester.vercel.app',
              description:
                'Interactive 3D & 2D study companion for B.Tech Semester I (Mathematics & Computing, LNJPIT Chapra / BEU) with KaTeX derivations, quizzes, and AI tutor.',
              creator: {
                '@type': 'Person',
                name: 'Mr-AnshuSingh',
                url: 'https://github.com/Mr-AnshuSingh',
                sameAs: ['https://github.com/Mr-AnshuSingh'],
              },
            }),
          }}
        />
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
