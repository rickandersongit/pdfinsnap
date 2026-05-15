import type { Metadata } from 'next'
import Link from 'next/link'
import { MergeTool } from './MergeTool'

export const metadata: Metadata = {
  title: 'Merge PDF Free Online — No Limits, No Watermarks | PDFInSnap',
  description: 'Combine multiple PDF files into one document for free. No file size limits, no watermarks, no account required. All processing happens in your browser.',
  keywords: 'merge pdf free, combine pdf online, join pdf files, merge pdf no watermark',
}

export default function MergePDFPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <span className="text-slate-700">Merge PDF</span>
      </nav>

      {/* Heading */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Merge PDF</h1>
        <p className="text-slate-600">Combine multiple PDFs into one file. Free, unlimited, no watermarks.</p>
      </div>

      {/* Tool */}
      <MergeTool />

      {/* Trust badges */}
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '♾️ No file size limits', '🆓 Always free'].map(b => (
          <span key={b}>{b}</span>
        ))}
      </div>

      {/* SEO Content */}
      <div className="mt-14 prose prose-slate prose-sm max-w-none">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">How to Merge PDF Files</h2>
        <ol className="space-y-2 text-slate-600 list-decimal list-inside">
          <li>Click <strong>Browse</strong> or drag and drop your PDF files into the upload area.</li>
          <li>Add as many PDF files as you need — there is no limit.</li>
          <li>Click the <strong>Merge PDFs</strong> button.</li>
          <li>Download your merged PDF file instantly.</li>
        </ol>

        <h2 className="text-xl font-semibold text-slate-800 mt-10 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Is PDFInSnap really free to use?',
              a: 'Yes. PDFInSnap is completely free with no daily limits, no file size caps, and no watermarks on your output files. Ever.',
            },
            {
              q: 'Are my PDF files safe?',
              a: 'Absolutely. All processing happens directly in your browser using JavaScript. Your files are never uploaded to any server — they never leave your device.',
            },
            {
              q: 'How many PDFs can I merge at once?',
              a: 'There is no limit. You can merge as many PDF files as you need in one go. The only constraint is your browser\'s available memory.',
            },
            {
              q: 'Does merging affect the quality of my PDF?',
              a: 'No. PDFInSnap combines your files at the document level — text, images, and formatting are preserved exactly as they were in the original files.',
            },
            {
              q: 'Can I merge password-protected PDFs?',
              a: 'PDFInSnap will attempt to merge password-protected files, but you may need to unlock them first if they have editing restrictions.',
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
