import { TOOLS } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Free PDF Tools —{' '}
          <span className="text-blue-600">In a Snap</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-xl mx-auto mb-8">
          Merge, compress, split, and convert PDFs for free. No account needed, no file limits, no watermarks.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          {['🔒 No Upload — Stays in Your Browser', '♾️ No Limits', '✅ No Watermarks', '🆓 Always Free'].map(badge => (
            <span key={badge} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-700 font-medium shadow-sm">
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <h2 className="text-lg font-semibold text-slate-700 mb-4">All PDF Tools</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {TOOLS.map(tool => (
          <ToolCard key={tool.slug} {...tool} />
        ))}
      </div>
    </div>
  )
}
