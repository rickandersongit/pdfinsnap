import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  verification: {
    google: 'kgeHWLdGmJmL6zp5UVU09F0mjoPE_HJYv_V3tv4Ge-8',
  },
  title: 'PDFInSnap — Free PDF Tools Online',
  description: 'Merge, compress, split, and convert PDFs for free. No file limits, no watermarks, no account needed. All processing happens in your browser.',
  keywords: 'merge pdf, compress pdf, split pdf, pdf tools free, pdf converter online',
  openGraph: {
    title: 'PDFInSnap — Free PDF Tools Online',
    description: 'Merge, compress, split, and convert PDFs for free. No limits, no watermarks.',
    siteName: 'PDFInSnap',
  },
}

const ADSENSE_ID = 'ca-pub-8720255608650207'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
