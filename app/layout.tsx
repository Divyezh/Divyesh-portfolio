import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Orbitron } from 'next/font/google'
import LenisProvider from '@/providers/LenisProvider'
import PillNav from '@/components/global/PillNav'
import ScrollBar from '@/components/global/ScrollBar'
import ChatBtn from '@/components/global/ChatBtn'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '900'],
  display: 'swap',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#00545f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://divyesh-portfolio-phi.vercel.app'),
  title: 'Divyesh Soni | Frontend Developer & Motion Engineer',
  description:
    'Portfolio of Divyesh Soni, Frontend Developer & Motion Engineer in Ahmedabad. Crafting React & Next.js interfaces with GSAP, Framer Motion, and Lenis.',
  keywords: [
    'Divyesh Soni',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'GSAP',
    'Framer Motion',
    'Ahmedabad',
    'Portfolio',
    'TypeScript',
  ],
  authors: [{ name: 'Divyesh Soni', url: 'https://github.com/Divyezh' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Divyesh Soni | Frontend Developer & Motion Engineer',
    description:
      'Frontend developer crafting React & Next.js interfaces with motion, detail and performance.',
    url: 'https://divyesh-portfolio-phi.vercel.app',
    siteName: 'Divyesh Soni Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divyesh Soni | Frontend Developer & Motion Engineer',
    description:
      'Frontend developer crafting React & Next.js interfaces with motion, detail and performance.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  verification: {
    google: 'googled1a697e54b4ff7a7',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://divyesh-portfolio-phi.vercel.app/#website',
        url: 'https://divyesh-portfolio-phi.vercel.app',
        name: 'Divyesh Soni — Frontend Developer & Motion Engineer',
        inLanguage: 'en-US',
      },
      {
        '@type': 'Person',
        '@id': 'https://divyesh-portfolio-phi.vercel.app/#person',
        name: 'Divyesh Soni',
        url: 'https://divyesh-portfolio-phi.vercel.app',
        telephone: '+917383502350',
        email: 'sonidivyesh2004@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ahmedabad',
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://github.com/Divyezh',
          'https://www.linkedin.com/in/divyesh-soni-60a5bb2a6/',
        ],
        jobTitle: 'Frontend Developer',
      },
    ],
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          key="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[--bg] text-[--ink] antialiased" suppressHydrationWarning>
        <LenisProvider>
          <ScrollBar />
          <PillNav />
          <ChatBtn />
          <main>{children}</main>
        </LenisProvider>
      </body>
    </html>
  )
}
