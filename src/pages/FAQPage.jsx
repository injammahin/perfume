import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import PageShell from '../components/PageShell'

const faqs = [
  ['How do I choose a fragrance online?', 'Start with the mood and note families you already enjoy. Product pages include top, heart and base notes, plus a concise description of the overall texture. In a real store, we would recommend ordering a discovery set before opening a full-size bottle.'],
  ['Do orders include samples?', 'In this concept store, fragrance orders are presented with two complimentary samples so customers can discover other compositions.'],
  ['How long does delivery take?', 'The demo checkout offers standard, express and priority options. Delivery windows shown there are illustrative and can be connected to your real logistics rules later.'],
  ['Can I return perfume?', 'The demo policy assumes unopened full-size products may be returned within 14 days. Your production policy should be adjusted to local consumer law and fulfillment requirements.'],
  ['Are payments real?', 'No. This project is a static client-demo storefront. The checkout UI is functional on the front end, but no payment gateway or backend order processing is connected.'],
  ['Can this be connected to Shopify or a custom API?', 'Yes. The current product data and cart state are separated cleanly enough to replace with an API, headless commerce service, Laravel backend or Shopify Storefront API.'],
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)
  return <div className="border-t border-ink/10"><button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-5 py-6 text-left"><span className="font-display text-2xl sm:text-3xl">{q}</span><ChevronDown className={`shrink-0 transition ${open ? 'rotate-180' : ''}`} /></button>{open && <p className="max-w-3xl pb-6 text-sm leading-7 text-ink/60">{a}</p>}</div>
}

export default function FAQPage() {
  return <PageShell><section className="container-page py-8 sm:py-12"><p className="eyebrow">Need to know</p><h1 className="mt-3 display-title">FAQ</h1><div className="mt-12 max-w-5xl">{faqs.map(([q,a]) => <Item key={q} q={q} a={a} />)}</div></section></PageShell>
}
