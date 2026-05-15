import type { Metadata } from 'next'
import Link from 'next/link'
import { CompressTool } from './CompressTool'

export const metadata: Metadata = {
  title: 'Compress PDF Free Online — Reduce File Size | PDFInSnap',
  description: 'Compress PDF files online for free. Reduce PDF file size without watermarks or limits. No upload — processed entirely in your browser.',
  keywords: 'compress pdf free, reduce pdf size, pdf compressor online, shrink pdf file',
}

export default function CompressPDFPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">Compress PDF</span>
      </nav>

      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Compress PDF</h1>
        <p className="text-slate-600">Reduce PDF file size instantly. Free, no limits, no watermarks.</p>
      </div>

      <CompressTool />

      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '♾️ No file size limits', '🆓 Always free'].map(b => (
          <span key={b}>{b}</span>
        ))}
      </div>

      <div className="mt-14 prose prose-slate prose-sm max-w-none">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">How to Compress a PDF File</h2>
        <ol className="space-y-2 text-slate-600 list-decimal list-inside">
          <li>Upload your PDF by dragging it into the upload area or clicking to browse.</li>
          <li>Choose a compression level: Low for best quality, High for smallest file size.</li>
          <li>Click <strong>Compress PDF</strong> and wait while your browser processes the file.</li>
          <li>Download your compressed PDF — no account or email required.</li>
        </ol>

        <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How much can I reduce a PDF file size?',
              a: 'Results vary depending on the PDF content. Image-heavy PDFs (scanned documents, photo PDFs) typically see 40–80% reduction. Text-only PDFs see less reduction since text is already compact.',
            },
            {
              q: 'Will compression reduce the quality of my PDF?',
              a: 'At Low and Medium compression levels, the quality difference is barely noticeable for most documents. High compression will visibly reduce image quality but produces the smallest file size.',
            },
            {
              q: 'Is my file safe when I compress it?',
              a: 'Yes. PDFInSnap compresses your PDF entirely inside your web browser. The file is never sent to any server — it stays on your device throughout the process.',
            },
            {
              q: 'Why is my compressed file larger than the original?',
              a: 'This can happen with text-only PDFs or PDFs that already use efficient compression. In that case, try a higher compression level or use the original file as-is.',
            },
            {
              q: 'Is there a file size limit?',
              a: 'No. PDFInSnap has no file size limits. Very large PDFs may take longer to process depending on your device\'s speed.',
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
