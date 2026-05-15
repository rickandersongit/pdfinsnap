import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About PDFInSnap — Free PDF Tools',
  description: 'PDFInSnap provides free, browser-based PDF tools. Learn about our privacy-first approach.',
}

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-4">About PDFInSnap</h1>
      <div className="space-y-5 text-slate-600 leading-relaxed">
        <p>
          PDFInSnap is a free, browser-based collection of PDF tools built to replace the frustrating freemium tools that limit you to 2–3 tasks per day or watermark your documents.
        </p>
        <p>
          Every tool on PDFInSnap runs entirely inside your browser using modern web technologies. Your files are never uploaded to any server — they stay on your device throughout the entire process.
        </p>
        <p>
          Our goal is simple: give everyone access to professional PDF tools with no paywalls, no accounts, and no limits.
        </p>
        <h2 className="text-lg font-semibold text-slate-800 pt-4">Our Principles</h2>
        <ul className="space-y-2 list-disc list-inside">
          <li><strong>Privacy first.</strong> Files never leave your browser.</li>
          <li><strong>Always free.</strong> No plans, no upgrades, no credit cards.</li>
          <li><strong>No watermarks.</strong> Your output files are clean.</li>
          <li><strong>No limits.</strong> Process as many files as you need.</li>
        </ul>
      </div>
    </div>
  )
}
