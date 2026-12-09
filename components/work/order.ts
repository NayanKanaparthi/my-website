import type { WorkItem } from '@/lib/content'

// Strongest, most current work first. Anything not listed keeps its CMS order after these.
export const casePriority = [
  'aigis-ai-governance-cli',
  'orivra',
  'berkley-ai-native-ecosystem',
  'berkley-rag-production-hardening',
  'avis-global-procurement-ai',
  'goldman-bib-ai-adoption',
  'anticipate-predictive-urban-safety',
  'tokenomics-ai-optimization',
  'reflexive-demand-ai-boom',
]

/** Visible (non-archived) case studies in display order. */
export function orderCaseStudies<T extends Pick<WorkItem, 'slug'>>(items: T[]): T[] {
  const rank = (slug: string) => {
    const i = casePriority.indexOf(slug)
    return i === -1 ? casePriority.length : i
  }
  return items
    .filter((i) => !(i as any).archived)
    .map((item, i) => ({ item, i }))
    .sort((a, b) => rank(a.item.slug) - rank(b.item.slug) || a.i - b.i)
    .map(({ item }) => item)
}
