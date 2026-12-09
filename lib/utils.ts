export function readTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}



/** Split "10,000+ downloads" into a figure and its label for display. */
export function splitMetric(metric?: string | { value?: string; label?: string }): { value?: string; label?: string } {
  if (!metric) return {}
  if (typeof metric === 'object') return metric
  const m = metric.match(/^(~?[\d.,]+\+?%?(?:\s?(?:s|ms|GB))?)\s+(.+)$/)
  return m ? { value: m[1], label: m[2] } : { value: metric }
}
