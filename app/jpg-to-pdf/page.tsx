import type { Metadata } from 'next'
import Link from 'next/link'
import { JpgToPdfTool } from './JpgToPdfTool'

export const metadata: Metadata = {
  title: 'JPG to PDF Free Online — Combine Images into PDF | PDFInSnap',
  description: 'Convert JPG and PNG images to PDF for free. Combine multiple images into a single PDF document. No upload, no watermarks.',
  keywords: 'jpg to pdf free, image to pdf online, convert png to pdf, combine images to pdf',
}

export default function JpgToPdfPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">JPG to PDF</span>
      </nav>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">JPG to PDF</h1>
        <p className="text-slate-600">Combine one or more images into a single PDF. Supports JPG and PNG. Free, no limits.</p>
      </div>
      <JpgToPdfTool />
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '📷 JPG & PNG supported', '🆓 Always free'].map(b => <span key={b}>{b}</span>)}
      </div>
      <div className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-slate-800">Frequently Asked Questions</h2>
        {[
          { q: 'Can I combine multiple images into one PDF?', a: 'Yes. Upload as many images as you need. Each image becomes one page in the PDF, in the order you uploaded them.' },
          { q: 'What image formats are supported?', a: 'JPG (JPEG) and PNG files are supported.' },
          { q: 'Will the image quality be preserved?', a: 'Yes. Images are embedded at their original resolution without any quality loss.' },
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
