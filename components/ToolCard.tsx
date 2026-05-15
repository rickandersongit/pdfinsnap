import Link from 'next/link'
import type { Tool } from '@/lib/tools'

const colorMap: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
  green: 'bg-green-50 text-green-600 group-hover:bg-green-100',
  orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-100',
  purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-100',
  pink: 'bg-pink-50 text-pink-600 group-hover:bg-pink-100',
  yellow: 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-100',
  cyan: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100',
  red: 'bg-red-50 text-red-600 group-hover:bg-red-100',
}

export function ToolCard({ slug, name, description, icon, color, ready }: Tool) {
  const iconClass = colorMap[color] ?? colorMap.blue

  const card = (
    <div className={`group bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 transition-all ${ready ? 'hover:shadow-md hover:border-blue-300 cursor-pointer' : 'opacity-70'}`}>
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl transition-colors ${iconClass}`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-900 text-sm">{name}</h3>
          {!ready && (
            <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">Soon</span>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  )

  if (!ready) return card
  return <Link href={`/${slug}`}>{card}</Link>
}
