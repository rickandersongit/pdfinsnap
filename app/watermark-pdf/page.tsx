import type { Metadata } from 'next'
import Link from 'next/link'
import { WatermarkTool } from './WatermarkTool'

export const metadata: Metadata = {
  title: 'Add Watermark to PDF Free Online | PDFInSnap',
  description: 'Add a text watermark to your PDF for free. Customize opacity, size, and position. No upload, no watermarks on output.',
  keywords: 'add watermark to pdf free, pdf watermark online, stamp pdf text, confidential watermark pdf',
}

export default function WatermarkPDFPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">Watermark PDF</span>
      </nav>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Watermark PDF</h1>
        <p className="text-slate-600">Add a custom text watermark to every page. Control opacity, size, and angle.</p>
      </div>
      <WatermarkTool />
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '💧 Custom text & opacity', '🆓 Always free'].map(b => <span key={b}>{b}</span>)}
      </div>
      <div className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-slate-800">Frequently Asked Questions</h2>
        {[
          { q: 'Can I customise the watermark text?', a: 'Yes. Enter any text — common choices are CONFIDENTIAL, DRAFT, SAMPLE, DO NOT COPY, or your company name.' },
          { q: 'Will the watermark appear on every page?', a: 'Yes. The watermark is applied to every page in the PDF automatically.' },
          { q: 'Can I control how visible the watermark is?', a: 'Yes. Use the Opacity slider to control transparency from very faint (5%) to clearly visible (80%).' },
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
