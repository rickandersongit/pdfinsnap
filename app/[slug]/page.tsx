import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ToolRenderer } from '@/components/ToolRenderer'
import { SLUG_TO_TOOL, allVariantSlugs } from '@/lib/seoRoutes'
import { VARIANT_CONTENT } from '@/lib/toolContent'
import { TOOLS } from '@/lib/tools'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return allVariantSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const content = VARIANT_CONTENT[slug]
  if (!content) return {}
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical: `https://pdfinsnap.com/${slug}` },
  }
}

export default async function VariantPage({ params }: Props) {
  const { slug } = await params
  const toolSlug = SLUG_TO_TOOL[slug]
  const content = VARIANT_CONTENT[slug]
  if (!toolSlug || !content) notFound()

  const tool = TOOLS.find((t) => t.slug === toolSlug)!

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: content.h1,
    url: `https://pdfinsnap.com/${slug}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: content.metaDescription,
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs text-slate-500 mb-6 flex items-center gap-1">
        <Link href="/" className="hover:text-blue-600 transition-colors">All Tools</Link>
        <span>›</span>
        <Link href={`/${toolSlug}`} className="hover:text-blue-600 transition-colors capitalize">
          {tool.name}
        </Link>
        <span>›</span>
        <span className="text-slate-700">{content.h1}</span>
      </nav>

      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{content.h1}</h1>
        <p className="text-slate-600">{content.intro}</p>
      </div>

      {content.useCaseTip && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800">
          <strong>Tip:</strong> {content.useCaseTip}
        </div>
      )}

      <ToolRenderer toolSlug={toolSlug} />

      <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {['🔒 Files stay in your browser', '♾️ No file size limits', '🆓 Always free'].map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>

      <div className="mt-14 prose prose-slate prose-sm max-w-none">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {content.faqs.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{q}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 pt-8 border-t border-slate-100">
        <p className="text-sm text-slate-500 mb-3">
          Also try the full{' '}
          <Link href={`/${toolSlug}`} className="text-blue-600 hover:underline">
            {tool.name}
          </Link>{' '}
          tool, or explore all{' '}
          <Link href="/" className="text-blue-600 hover:underline">
            PDF tools
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
