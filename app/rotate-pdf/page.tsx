import type { Metadata } from 'next'
import Link from 'next/link'
import { RotateTool } from './RotateTool'

export const metadata: Metadata = {
  title: 'Rotate PDF Free Online — Fix Page Orientation | PDFInSnap',
  description: 'Rotate PDF pages online for free. Fix upside-down or sideways pages. Rotate 90°, 180°, or 270°. No upload, no watermarks.',
  keywords: 'rotate pdf free, fix pdf orientation, rotate pdf pages online, flip pdf',
}

export default function RotatePDFPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">Rotate PDF</span>
      </nav>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Rotate PDF</h1>
        <p className="text-slate-600">Fix upside-down or sideways pages. Rotate all pages 90°, 180°, or 270°.</p>
      </div>
      <RotateTool />
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '↻ All pages rotated', '🆓 Always free'].map(b => <span key={b}>{b}</span>)}
      </div>
      <div className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-slate-800">Frequently Asked Questions</h2>
        {[
          { q: 'Does rotating affect all pages?', a: 'Yes. The selected rotation is applied to every page in the document.' },
          { q: 'Will the rotation be permanent?', a: 'Yes. The downloaded PDF will have the new orientation saved permanently.' },
          { q: 'Are my files safe?', a: 'Your files are processed entirely in your browser and never uploaded to any server.' },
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
