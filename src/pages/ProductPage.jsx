import { useMemo, useState } from 'react'
import { ChevronDown, Heart, Minus, Plus, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-t border-ink/10">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-5 text-left text-xs font-semibold uppercase tracking-[.12em]">
        {title}<ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="pb-5 text-sm leading-7 text-ink/60">{children}</div>}
    </div>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug) || products[0]
  const [size, setSize] = useState(product.sizes[1].label)
  const [qty, setQty] = useState(1)
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const selectedSize = product.sizes.find((item) => item.label === size)
  const recommendations = useMemo(() => products.filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)).slice(0, 4), [product])
  const wished = wishlist.includes(product.id)

  return (
    <PageShell>
      <section className="container-page py-5 sm:py-8">
        <div className="mb-5 text-[10px] uppercase tracking-[.15em] text-ink/40"><Link to="/">Home</Link> / <Link to="/shop">Perfumes</Link> / <span className="text-ink">{product.name}</span></div>
        <div className="grid gap-5 lg:grid-cols-[1.08fr_.92fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2 overflow-hidden rounded-[7px] bg-[#ebe7df]">
              <img src={product.image} alt={product.name} decoding="async" onError={(event) => { event.currentTarget.src = '/images/products/perfume-01.jpg' }} className="mx-auto aspect-[1.08/1] w-full max-w-[780px] object-cover" />
            </div>
            <div className="relative min-h-[310px] overflow-hidden rounded-[7px] bg-forest p-7 text-white sm:min-h-[380px]">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
              <p className="text-[9px] uppercase tracking-[.2em] text-white/50">Olfactive character</p>
              <p className="mt-10 font-display text-5xl leading-[.9]">{product.category}<br />with depth.</p>
              <p className="absolute bottom-7 left-7 right-7 text-xs leading-6 text-white/60">{product.notes.top[0]} · {product.notes.heart[0]} · {product.notes.base[0]}</p>
            </div>
            <div className="min-h-[310px] overflow-hidden rounded-[7px] bg-sand p-7 sm:min-h-[380px]">
              <p className="text-[9px] uppercase tracking-[.2em] text-ink/40">The composition</p>
              <div className="mt-9 space-y-6">
                {Object.entries(product.notes).map(([key, notes]) => (
                  <div key={key}><p className="font-display text-2xl capitalize">{key} notes</p><p className="mt-1 text-xs leading-5 text-ink/50">{notes.join(' · ')}</p></div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:pl-5">
            <div className="sticky top-44 rounded-[7px] border border-ink/10 bg-white p-6 shadow-[0_12px_45px_rgba(17,20,18,.04)] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">{product.collection}</p>
                <div className="flex items-center gap-1 text-xs"><Star size={13} fill="currentColor" /> {product.rating} <span className="text-ink/30">({product.reviews})</span></div>
              </div>
              <h1 className="mt-4 font-display text-5xl leading-none sm:text-6xl">{product.name}</h1>
              <p className="mt-4 text-sm uppercase tracking-[.12em] text-ink/40">{product.type}</p>
              <p className="mt-6 text-sm leading-7 text-ink/60">{product.description}</p>

              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-[.12em]">Choose size</p><span className="text-xs text-ink/40">from ${product.sizes[0].price}</span></div>
                <div className="grid grid-cols-3 gap-2">
                  {product.sizes.map((item) => <button key={item.label} onClick={() => setSize(item.label)} className={`rounded-[7px] border p-3 text-center transition ${size === item.label ? 'border-forest bg-forest text-white' : 'border-ink/10 hover:border-ink/40'}`}><span className="block text-xs font-semibold">{item.label}</span><span className={`mt-1 block text-[10px] ${size === item.label ? 'text-white/60' : 'text-ink/40'}`}>${item.price}</span></button>)}
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <div className="flex h-12 items-center rounded-[7px] border border-ink/20">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-12 w-10 place-items-center"><Minus size={14} /></button>
                  <span className="w-8 text-center text-xs">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="grid h-12 w-10 place-items-center"><Plus size={14} /></button>
                </div>
                <button onClick={() => addToCart(product, size, qty)} className="btn-primary flex-1">Add to bag · ${(selectedSize.price * qty).toFixed(0)}</button>
                <button onClick={() => toggleWishlist(product.id)} className={`grid h-12 w-12 shrink-0 place-items-center rounded-[7px] border border-ink/20 transition hover:bg-bone ${wished ? 'text-wine' : ''}`} aria-label="Wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-y border-ink/10 py-5 text-center">
                <div><Truck size={17} className="mx-auto" /><p className="mt-2 text-[9px] uppercase tracking-wider text-ink/50">Free $150+</p></div>
                <div><Sparkles size={17} className="mx-auto" /><p className="mt-2 text-[9px] uppercase tracking-wider text-ink/50">2 samples</p></div>
                <div><ShieldCheck size={17} className="mx-auto" /><p className="mt-2 text-[9px] uppercase tracking-wider text-ink/50">Secure pay</p></div>
              </div>

              <div className="mt-1">
                <Accordion title="Story & inspiration" defaultOpen><p>{product.description} Designed as a close-wearing composition that changes gradually from bright opening notes into a textured, long-lasting drydown.</p></Accordion>
                <Accordion title="Ingredients & care"><p>Alcohol denat., parfum/fragrance, water/aqua and fragrance allergens naturally present in perfume oils. Store away from direct heat and sunlight.</p></Accordion>
                <Accordion title="Shipping & returns"><p>Complimentary express shipping over $150. Unopened products may be returned within 14 days. Discovery samples let you try before opening your full-size bottle.</p></Accordion>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading eyebrow="Continue exploring" title="You may also like" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {recommendations.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}
        </div>
      </section>
    </PageShell>
  )
}
