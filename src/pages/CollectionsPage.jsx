import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { collections, products } from '../data/products'

export default function CollectionsPage() {
  return (
    <PageShell>
      <section className="container-page py-8 sm:py-12">
        <div className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div><p className="eyebrow">Worlds of scent</p><h1 className="mt-3 display-title">Collections</h1></div>
          <p className="max-w-xl text-sm leading-7 text-ink/60 lg:justify-self-end">Each collection begins with an atmosphere: sun on stone, flowers after dark, quiet studio materials. Explore the fragrances grouped by the world they inhabit.</p>
        </div>
      </section>

      <section className="container-page space-y-5 pb-20">
        {collections.map((collection, index) => {
          const related = products.filter((p) => p.collection === collection.name).slice(0, 3)
          return (
            <article id={collection.name.toLowerCase().replaceAll(' ', '-')} key={collection.name} className="overflow-hidden rounded-[7px] border border-ink/10 bg-white">
              <div className={`grid min-h-[560px] ${index % 2 ? 'lg:grid-cols-[.9fr_1.1fr]' : 'lg:grid-cols-[1.1fr_.9fr]'}`}>
                <div className={`relative min-h-[420px] overflow-hidden ${index % 2 ? 'lg:order-2' : ''}`}>
                  <img src={collection.image} alt={collection.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                  <span className="absolute left-6 top-6 rounded-full bg-white/80 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em]">Collection 0{index + 1}</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                  <p className="eyebrow">{collection.subtitle}</p>
                  <h2 className="mt-4 font-display text-5xl leading-[.94] sm:text-6xl">{collection.name}</h2>
                  <p className="mt-5 max-w-md text-sm leading-7 text-ink/60">A curated study in texture and contrast. Familiar materials are reframed with modern proportions, letting the composition unfold slowly and naturally on skin.</p>
                  <div className="mt-7 flex items-center gap-4"><Link to={`/shop?collection=${encodeURIComponent(collection.name)}`} className="btn-primary">Shop collection</Link><span className="text-xs text-ink/40">{related.length || 3} signature scents</span></div>
                </div>
              </div>
              {related.length > 0 && <div className="border-t border-ink/10 p-5 sm:p-7"><div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{related.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}</div></div>}
            </article>
          )
        })}
      </section>

      <section className="container-page pb-24">
        <div className="flex flex-col items-start justify-between gap-7 rounded-[7px] bg-forest p-8 text-white sm:p-10 lg:flex-row lg:items-end lg:p-14">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/40">Not sure where to start?</p><h2 className="mt-3 font-display text-5xl leading-none sm:text-6xl">Choose by feeling.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/60">Browse the full fragrance library and filter by floral, woody, amber, citrus or fresh profiles.</p></div>
          <Link to="/shop" className="inline-flex items-center gap-3 rounded-[7px] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[.12em] text-ink transition hover:bg-sand">Browse all <ArrowRight size={15} /></Link>
        </div>
      </section>
    </PageShell>
  )
}
