import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function WishlistPage() {
  const { wishlist } = useStore()
  const items = products.filter((p) => wishlist.includes(p.id))
  return (
    <PageShell>
      <section className="container-page py-8 sm:py-12">
        <div className="border-b border-ink/10 pb-8"><p className="eyebrow">Saved for later</p><h1 className="mt-3 display-title">Wishlist</h1></div>
        {items.length ? <div className="grid grid-cols-2 gap-x-3 gap-y-9 py-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">{items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div> : <div className="grid min-h-[500px] place-items-center text-center"><div><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand"><Heart /></div><h2 className="mt-5 font-display text-5xl">Save what catches your eye.</h2><p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink/50">Use the heart on any fragrance to build a shortlist before deciding what belongs in your scent wardrobe.</p><Link to="/shop" className="btn-primary mt-7">Explore fragrances</Link></div></div>}
      </section>
    </PageShell>
  )
}
