import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — PDFInSnap',
  description: 'PDFInSnap privacy policy. Your files never leave your browser.',
}

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Your Files Stay on Your Device</h2>
          <p>PDFInSnap processes all files directly in your web browser. No files are uploaded to our servers. We do not have access to the content of your documents at any point.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Data We Collect</h2>
          <p>We do not collect personal information. We may use anonymous analytics (page views, tool usage counts) to understand how the site is used and improve it. This data contains no personally identifiable information.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Cookies and Advertising</h2>
          <p>PDFInSnap may display ads served by Google AdSense. Google may use cookies to serve relevant ads based on your browsing history. You can opt out via <a href="https://www.google.com/settings/ads" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Third-Party Services</h2>
          <p>We may use third-party services such as Vercel (hosting) and Google Analytics. These services have their own privacy policies.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Contact</h2>
          <p>If you have any questions about this privacy policy, please visit our <a href="/about" className="text-blue-600 hover:underline">About</a> page.</p>
        </section>
      </div>
    </div>
  )
}
