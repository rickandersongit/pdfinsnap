import type { Metadata } from 'next'
import Link from 'next/link'
import { SplitTool } from './SplitTool'

export const metadata: Metadata = {
  title: 'Split PDF Free Online — Extract Pages | PDFInSnap',
  description: 'Split PDF files online for free. Extract specific pages or split every page into a separate file. No upload, no watermarks, no limits.',
  keywords: 'split pdf free, extract pdf pages, separate pdf pages, pdf splitter online',
}

export default function SplitPDFPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">Split PDF</span>
      </nav>

      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Split PDF</h1>
        <p className="text-slate-600">Extract pages or split every page into a separate file. Free, no limits.</p>
      </div>

      <SplitTool />

      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '♾️ No page limits', '🆓 Always free'].map(b => (
          <span key={b}>{b}</span>
        ))}
      </div>

      <div className="mt-14 prose prose-slate prose-sm max-w-none">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">How to Split a PDF File</h2>
        <ol className="space-y-2 text-slate-600 list-decimal list-inside">
          <li>Upload the PDF you want to split.</li>
          <li>Choose your split mode: extract a page range or split every page into a separate file.</li>
          <li>Click <strong>Split PDF</strong> to process.</li>
          <li>Download your files — individually or all at once.</li>
        </ol>

        <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Can I extract specific pages from a PDF?',
              a: 'Yes. Use "Extract page range" mode and enter the start and end page numbers. The output will be a single PDF containing only those pages.',
            },
            {
              q: 'How do I split a PDF into individual pages?',
              a: 'Choose "Split all pages" mode. Each page in your PDF will be saved as a separate PDF file, which you can download individually or all at once.',
            },
            {
              q: 'Is there a limit on how many pages I can split?',
              a: 'No. PDFInSnap has no page limits. You can split PDFs of any length.',
            },
            {
              q: 'Will the split PDFs retain the original quality?',
              a: 'Yes. Splitting does not re-render or compress the pages — they are extracted directly from the original file at full quality.',
            },
          ].map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{q}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
