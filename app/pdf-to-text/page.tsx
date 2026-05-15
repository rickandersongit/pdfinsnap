import type { Metadata } from 'next'
import Link from 'next/link'
import { PdfToTextTool } from './PdfToTextTool'

export const metadata: Metadata = {
  title: 'PDF to Text Free Online — Extract Text from PDF | PDFInSnap',
  description: 'Extract text content from any PDF file for free. Copy or download as .txt. No upload, no account required.',
  keywords: 'pdf to text free, extract text from pdf, pdf text extractor online, copy text from pdf',
}

export default function PdfToTextPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">PDF to Text</span>
      </nav>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">PDF to Text</h1>
        <p className="text-slate-600">Extract all text from a PDF. Copy to clipboard or download as a .txt file.</p>
      </div>
      <PdfToTextTool />
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '📋 Copy or download', '🆓 Always free'].map(b => <span key={b}>{b}</span>)}
      </div>
      <div className="mt-14 space-y-6">
        <h2 className="text-xl font-semibold text-slate-800">Frequently Asked Questions</h2>
        {[
          { q: 'Why is the extracted text empty or garbled?', a: 'This happens when the PDF is a scanned document (an image of text rather than real text). Scanned PDFs require OCR software to extract text.' },
          { q: 'Does it extract text from all pages?', a: 'Yes. Text from every page is extracted and organised by page number.' },
          { q: 'Can I download the extracted text?', a: 'Yes. Click the .txt button to download the full extracted text as a plain text file.' },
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
