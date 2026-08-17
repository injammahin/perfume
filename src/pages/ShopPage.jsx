import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const categories = ['All', 'Floral', 'Woody', 'Amber', 'Citrus', 'Fresh', 'Fruity', 'Gourmand']
const collections = ['All', 'Desert Rituals', 'Midnight Botanica', 'Atelier Essentials', 'Sun Studies', 'Coastal Studies']

export default function ShopPage() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const requestedCategory = params.get('category')
  const requestedCollection = params.get('collection')
  const [category, setCategory] = useState(categories.includes(requestedCategory) ? requestedCategory : 'All')
  const [collection, setCollection] = useState(collections.includes(requestedCollection) ? requestedCollection : 'All')
  const [sort, setSort] = useState('featured')
  const [query, setQuery] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setCategory(categories.includes(requestedCategory) ? requestedCategory : 'All')
    setCollection(collections.includes(requestedCollection) ? requestedCollection : 'All')
  }, [location.search])

  const visible = useMemo(() => {
    let list = [...products]
    if (category !== 'All') list = list.filter((p) => p.category === category)
    if (collection !== 'All') list = list.filter((p) => p.collection === collection)
    if (query.trim()) {
      const term = query.toLowerCase()
      list = list.filter((p) => `${p.name} ${p.collection} ${p.category} ${p.description}`.toLowerCase().includes(term))
    }
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    if (sort === 'newest') list.sort((a, b) => b.id - a.id)
    return list
  }, [category, collection, sort, query])

  const clear = () => { setCategory('All'); setCollection('All'); setQuery('') }

  return (
    <PageShell>
      <section className="container-page pt-6 sm:pt-10">
        <div className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-[1fr_.9fr] lg:items-end">
          <div>
            <p className="eyebrow">The fragrance library</p>
            <h1 className="mt-3 display-title">All perfumes</h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-ink/60 lg:justify-self-end">Explore a modern wardrobe of florals, woods, musks and resins. Every fragrance is designed to feel distinct on skin while sharing the same quiet visual language.</p>
        </div>
      </section>

      <section className="container-page py-7">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[.12em] transition ${category === item ? 'border-forest bg-forest text-white' : 'border-ink/10 bg-white hover:border-ink/30'}`}>{item}</button>)}
          </div>
          <div className="flex items-center gap-2">
            <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[7px] border border-ink/10 bg-white px-3 xl:w-64 xl:flex-none">
              <Search size={15} className="text-ink/40" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="min-w-0 flex-1 bg-transparent text-xs outline-none" />
            </label>
            <button onClick={() => setFiltersOpen(true)} className="flex h-10 items-center gap-2 rounded-[7px] border border-ink/10 bg-white px-3 text-[10px] font-semibold uppercase tracking-[.11em] lg:hidden"><Filter size={15} /> Filters</button>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="hidden h-10 rounded-[7px] border border-ink/10 bg-white px-3 text-xs outline-none lg:block">
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="rating">Top rated</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-9 lg:grid-cols-[220px_1fr] xl:grid-cols-[250px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-44 rounded-[7px] border border-ink/10 bg-white p-5">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"><SlidersHorizontal size={15} /> Filters</p>
                <button onClick={clear} className="text-[10px] uppercase tracking-wider text-ink/40 underline underline-offset-4">Clear</button>
              </div>
              <div className="py-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/40">Collection</p>
                <div className="space-y-2.5">
                  {collections.map((item) => <label key={item} className="flex cursor-pointer items-center gap-3 text-xs"><input type="radio" name="collection" checked={collection === item} onChange={() => setCollection(item)} className="accent-[#17372D]" />{item}</label>)}
                </div>
              </div>
              <div className="border-t border-ink/10 py-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/40">Price</p>
                <div className="h-1 rounded-full bg-sand"><div className="h-1 w-4/5 rounded-full bg-forest" /></div>
                <div className="mt-3 flex justify-between text-[10px] text-ink/50"><span>$80</span><span>$280</span></div>
              </div>
              <div className="border-t border-ink/10 pt-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/40">Concentration</p>
                <label className="mb-2 flex items-center gap-3 text-xs"><input type="checkbox" defaultChecked className="accent-[#17372D]" /> Eau de Parfum</label>
                <label className="flex items-center gap-3 text-xs"><input type="checkbox" defaultChecked className="accent-[#17372D]" /> Extrait de Parfum</label>
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-5 flex items-center justify-between border-b border-ink/10 pb-4">
              <p className="text-xs text-ink/50"><strong className="text-ink">{visible.length}</strong> fragrances</p>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-[7px] border border-ink/10 bg-white px-3 text-[11px] outline-none lg:hidden">
                <option value="featured">Featured</option><option value="newest">Newest</option><option value="rating">Top rated</option><option value="price-low">Price low</option><option value="price-high">Price high</option>
              </select>
            </div>
            {visible.length ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 xl:grid-cols-3 xl:gap-x-6">
                {visible.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
              </div>
            ) : (
              <div className="grid min-h-[430px] place-items-center rounded-[7px] border border-dashed border-ink/20 bg-white text-center">
                <div><p className="font-display text-4xl">No scent found.</p><p className="mt-2 text-sm text-ink/40">Try removing a filter or searching another note.</p><button onClick={clear} className="btn-primary mt-5">Reset filters</button></div>
              </div>
            )}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.button onClick={() => setFiltersOpen(false)} className="fixed inset-0 z-[80] bg-ink/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 28 }} className="fixed inset-x-0 bottom-0 z-[90] max-h-[82vh] overflow-y-auto rounded-t-[16px] bg-bone p-6 lg:hidden">
              <div className="mb-7 flex items-center justify-between"><h2 className="font-display text-3xl">Filter perfumes</h2><button onClick={() => setFiltersOpen(false)}><X /></button></div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/40">Category</p>
              <div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-3 py-2 text-[10px] uppercase tracking-wider ${category === item ? 'bg-forest text-white' : 'bg-white'}`}>{item}</button>)}</div>
              <p className="mb-3 mt-7 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/40">Collection</p>
              <div className="grid gap-2">{collections.map((item) => <label key={item} className="flex items-center gap-3 rounded-[7px] bg-white p-3 text-xs"><input type="radio" checked={collection === item} onChange={() => setCollection(item)} name="mobileCollection" />{item}</label>)}</div>
              <button onClick={() => setFiltersOpen(false)} className="btn-primary mt-7 w-full">Show {visible.length} products</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
