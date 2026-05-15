import Link from 'next/link'

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 text-lg hover:text-blue-600 transition-colors">
          <span className="text-2xl">⚡</span>
          <span>PDFInSnap</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
        </nav>
      </div>
    </header>
  )
}
