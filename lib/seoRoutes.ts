import { TOOLS } from './tools'

export type ToolSlug = (typeof TOOLS)[number]['slug']

// Tier 2: keyword synonym variants — 3 per tool
export const TIER2_VARIANTS: Record<ToolSlug, string[]> = {
  'compress-pdf': ['reduce-pdf-size', 'shrink-pdf', 'pdf-compressor'],
  'merge-pdf':    ['combine-pdf', 'combine-pdf-files', 'join-pdf-files'],
  'split-pdf':    ['extract-pages-from-pdf', 'separate-pdf-pages', 'split-pdf-pages'],
  'pdf-to-jpg':   ['convert-pdf-to-jpg', 'pdf-to-image', 'pdf-to-jpeg'],
  'jpg-to-pdf':   ['convert-jpg-to-pdf', 'image-to-pdf', 'photos-to-pdf'],
  'rotate-pdf':   ['rotate-pdf-pages', 'fix-pdf-orientation', 'flip-pdf-pages'],
  'watermark-pdf':['add-watermark-to-pdf', 'stamp-pdf', 'pdf-stamp'],
  'pdf-to-text':  ['extract-text-from-pdf', 'pdf-text-extractor', 'copy-text-from-pdf'],
}

// Tier 3: use-case specific variants — 2 per tool
export const TIER3_VARIANTS: Record<ToolSlug, string[]> = {
  'compress-pdf': ['compress-pdf-for-email', 'compress-pdf-for-resume'],
  'merge-pdf':    ['merge-pdf-free', 'merge-two-pdf-files'],
  'split-pdf':    ['split-pdf-into-single-pages', 'extract-one-page-from-pdf'],
  'pdf-to-jpg':   ['convert-pdf-to-jpg-free', 'pdf-to-jpg-high-quality'],
  'jpg-to-pdf':   ['convert-images-to-pdf', 'jpg-to-pdf-free'],
  'rotate-pdf':   ['rotate-pdf-90-degrees', 'rotate-pdf-free'],
  'watermark-pdf':['watermark-pdf-free', 'add-text-watermark-to-pdf'],
  'pdf-to-text':  ['extract-text-from-pdf-free', 'pdf-to-txt'],
}

// Reverse lookup: variant slug → canonical tool slug
export const SLUG_TO_TOOL: Record<string, ToolSlug> = {}
for (const [tool, variants] of Object.entries(TIER2_VARIANTS)) {
  for (const v of variants) SLUG_TO_TOOL[v] = tool as ToolSlug
}
for (const [tool, variants] of Object.entries(TIER3_VARIANTS)) {
  for (const v of variants) SLUG_TO_TOOL[v] = tool as ToolSlug
}

export function tier1Slugs(): string[] {
  return TOOLS.map(t => t.slug)
}

export function tier2Slugs(): string[] {
  return Object.values(TIER2_VARIANTS).flat()
}

export function tier3Slugs(): string[] {
  return Object.values(TIER3_VARIANTS).flat()
}

export function allVariantSlugs(): string[] {
  return [...tier2Slugs(), ...tier3Slugs()]
}
