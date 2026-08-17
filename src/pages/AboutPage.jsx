import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Newsletter from '../components/Newsletter'
import { editorialImages } from '../data/products'

export default function AboutPage() {
  return (
    <PageShell>
      <section className="container-page py-6 sm:py-10">
        <div className="relative min-h-[680px] overflow-hidden rounded-[7px] bg-ink text-white">
          <img src={editorialImages.ritual} alt="Perfume studio still life" className="absolute inset-0 h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />
          <div className="relative z-10 flex min-h-[680px] max-w-3xl flex-col justify-end p-7 sm:p-12 lg:p-16">
            <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-white/50">Our story</p>
            <h1 className="mt-4 font-display text-6xl leading-[.88] sm:text-8xl">Memory, material,<br />modern ritual.</h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/60">Afrobeautyshop is a fictional contemporary fragrance house created for this storefront demo. Its visual language celebrates restraint, tactility and scent stories shaped by place.</p>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div><p className="eyebrow">Why we exist</p><h2 className="mt-4 section-title">Luxury without the distance.</h2></div>
        <div className="space-y-5 text-sm leading-8 text-ink/60"><p>We imagine fragrance as an object you should want to use, not preserve on a shelf. The compositions are expressive, but the experience around them is calm: clear information, thoughtful sampling and packaging designed to feel good in the hand.</p><p>The house brings together references from botanical gardens, textile studios, desert landscapes and nighttime city streets. Rather than copying a single heritage language, it builds a new one from material, light and memory.</p></div>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            ['01', 'Material first', 'Ingredients and textures lead the creative direction, from crisp citrus peel to dry cedar, rose and resin.'],
            ['02', 'Designed to evolve', 'Each scent is structured to change on skin, revealing new facets rather than staying flat from first spray to drydown.'],
            ['03', 'Considered objects', 'Minimal packaging, useful formats and a visual system that lets the fragrance remain the focus.'],
          ].map(([n, title, copy]) => <div key={n} className="rounded-[7px] border border-ink/10 bg-white p-7 sm:p-8"><span className="font-display text-3xl text-gold">{n}</span><h3 className="mt-16 font-display text-4xl">{title}</h3><p className="mt-4 text-xs leading-6 text-ink/50">{copy}</p></div>)}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="grid overflow-hidden rounded-[7px] bg-sand lg:grid-cols-2">
          <img src={editorialImages.story} alt="Perfume and flower" className="h-full min-h-[520px] w-full object-cover" />
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14"><p className="eyebrow">The design language</p><h2 className="mt-4 font-display text-5xl leading-[.94] sm:text-6xl">Quiet enough for the scent to speak.</h2><p className="mt-5 text-sm leading-7 text-ink/60">Soft neutrals, forest green, warm metallics and generous space form the visual foundation. Rounded corners stay intentionally subtle at 7px, giving the interface softness without turning it playful.</p><Link to="/shop" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em] underline underline-offset-6">Experience the collection <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <Newsletter />
    </PageShell>
  )
}
