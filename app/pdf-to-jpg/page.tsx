import type { Metadata } from 'next'
import Link from 'next/link'
import { PdfToJpgTool } from './PdfToJpgTool'

export const metadata: Metadata = {
  title: 'PDF to JPG Free Online — Convert PDF Pages to Images | PDFInSnap',
  description: 'Convert PDF pages to JPG or PNG images for free. No upload, no watermarks, no limits. All conversion happens in your browser.',
  keywords: 'pdf to jpg free, pdf to image online, convert pdf to jpeg, pdf page to image',
}

export default function PdfToJpgPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">PDF to JPG</span>
      </nav>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">PDF to JPG</h1>
        <p className="text-slate-600">Convert every page of a PDF into a JPG or PNG image. Free, no limits.</p>
      </div>
      <PdfToJpgTool />
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '🖼️ JPG and PNG supported', '🆓 Always free'].map(b => <span key={b}>{b}</span>)}
      </div>
      <div className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-slate-800">Frequently Asked Questions</h2>
        {[
          { q: 'Can I choose between JPG and PNG output?', a: 'Yes. JPG is smaller and better for photos. PNG is lossless and better for diagrams, screenshots, or documents with text.' },
          { q: 'How many pages can I convert?', a: 'All pages in your PDF are converted at once, with no limit on page count.' },
          { q: 'Are my files uploaded to a server?', a: 'No. All conversion happens directly in your browser using JavaScript. Your files never leave your device.' },
        ].map(({ q, a }) => (
          <div key={q}>
            <h3 className="font-semibold text-slate-800 text-sm mb-1">{q}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
