import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col items-center gap-4 text-sm text-slate-500">
        <p className="flex items-center gap-2 text-slate-400 text-xs">
          <span>🔒</span>
          Files processed in your browser. Never uploaded to a server.
        </p>
        <nav className="flex items-center gap-6">
          <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms</Link>
        </nav>
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} PDFInSnap. Free PDF tools for everyone.</p>
      </div>
    </footer>
  )
}
