/** Magazine section opener: running head, huge condensed title, serif deck. */
export default function PageHeader({
  title,
  intro,
  section,
  long = false,
}: {
  title: string
  intro?: string
  /** Right side of the running head. */
  section?: string
  /** Use for long titles so they wrap at a smaller size. */
  long?: boolean
}) {
  return (
    <div className={`opener inner${long ? ' long' : ''}`}>
      <div className="folio">
        <span>Nayan Kanaparthi</span>
        <span>{section ?? title}</span>
      </div>
      <div className="opener-row">
        <h1>{title}</h1>
        {intro && <p className="deck">{intro}</p>}
      </div>
    </div>
  )
}
