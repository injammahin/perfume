import { Sparkles } from 'lucide-react'

export default function AnnouncementBar() {
  return (
    <div className="bg-forest px-4 py-2 text-center text-[11px] font-medium tracking-wide text-white sm:text-xs">
      <span className="inline-flex items-center gap-2">
        <Sparkles size={13} /> Complimentary discovery trio on orders over $150
      </span>
    </div>
  )
}
