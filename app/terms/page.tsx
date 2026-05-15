import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — PDFInSnap',
  description: 'PDFInSnap terms of service.',
}

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Terms of Service</h1>
      <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Acceptance of Terms</h2>
          <p>By using PDFInSnap, you agree to these terms of service. If you do not agree, please do not use the service.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Use of Service</h2>
          <p>PDFInSnap provides free PDF processing tools for personal and professional use. You agree to use the service only for lawful purposes and not to process files that infringe on the rights of others.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">No Warranty</h2>
          <p>PDFInSnap is provided &quot;as is&quot; without warranty of any kind. We do not guarantee that the service will be error-free or uninterrupted. Use at your own risk, and always keep backups of important documents.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Limitation of Liability</h2>
          <p>PDFInSnap shall not be liable for any loss or damage arising from your use of the service, including loss of data or documents.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Changes to Terms</h2>
          <p>We may update these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.</p>
        </section>
      </div>
    </div>
  )
}
