import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function SectionHeading({ eyebrow, title, description, link, linkLabel = 'View all' }) {
  return (
    <div className="mb-8 flex flex-col gap-5 border-t border-ink/20 pt-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="mt-4 max-w-xl text-sm leading-7 text-ink/60">{description}</p>}
      </div>
      {link && <Link to={link} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] underline decoration-ink/20 underline-offset-8 transition hover:decoration-ink">{linkLabel}<ArrowUpRight size={15} /></Link>}
    </div>
  )
}
