import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const wished = wishlist.includes(product.id)

  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .45, delay: Math.min(index * .05, .2) }} className="group min-w-0">
      <div className="relative overflow-hidden rounded-[7px] bg-[#eeebe5]">
        <Link to={`/product/${product.slug}`} className="block aspect-[4/5] overflow-hidden">
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.src = '/images/products/perfume-01.jpg' }} className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]" />
        </Link>
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.14em] backdrop-blur">{product.badge}</span>}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button onClick={() => toggleWishlist(product.id)} className={`grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white/90 transition hover:bg-ink hover:text-white ${wished ? 'text-wine' : ''}`} aria-label="Wishlist"><Heart size={16} fill={wished ? 'currentColor' : 'none'} /></button>
          <Link to={`/product/${product.slug}`} className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white/90 opacity-0 transition hover:bg-ink hover:text-white group-hover:opacity-100" aria-label="View product"><Eye size={16} /></Link>
        </div>
        <button onClick={() => addToCart(product)} className="absolute bottom-3 left-3 right-3 flex h-11 translate-y-4 items-center justify-center gap-2 rounded-[7px] bg-forest text-[10px] font-semibold uppercase tracking-[.13em] text-white opacity-0 shadow-lg transition duration-300 hover:bg-ink group-hover:translate-y-0 group-hover:opacity-100">
          <ShoppingBag size={15} /> Add 50 ml · ${product.price}
        </button>
      </div>
      <div className="pt-4">
        <div className="mb-1 flex items-start justify-between gap-4">
          <Link to={`/product/${product.slug}`} className="text-sm font-semibold uppercase tracking-[.08em] transition hover:text-forest">{product.name}</Link>
          <span className="whitespace-nowrap text-sm font-semibold">${product.price}</span>
        </div>
        <p className="text-xs leading-5 text-ink/40">{product.collection} · {product.type}</p>
      </div>
    </motion.article>
  )
}
