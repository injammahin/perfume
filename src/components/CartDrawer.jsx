import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function CartDrawer() {
  const { cartOpen, setCartOpen, detailedCart, subtotal, updateQty, removeFromCart } = useStore()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.button aria-label="Close cart" onClick={() => setCartOpen(false)} className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 250, damping: 28 }} className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-bone shadow-lift">
            <div className="flex items-center justify-between border-b border-ink/10 p-5 sm:p-6">
              <div>
                <p className="eyebrow">Your selection</p>
                <h2 className="mt-1 font-display text-3xl">Shopping bag</h2>
              </div>
              <button onClick={() => setCartOpen(false)} className="rounded-full p-2 transition hover:bg-ink/5"><X /></button>
            </div>

            {detailedCart.length === 0 ? (
              <div className="grid flex-1 place-items-center p-8 text-center">
                <div>
                  <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-sand"><ShoppingBag /></div>
                  <h3 className="font-display text-3xl">Your bag is quiet</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-ink/60">Discover a fragrance and build a ritual that feels unmistakably yours.</p>
                  <Link onClick={() => setCartOpen(false)} to="/shop" className="btn-primary mt-6">Explore perfumes</Link>
                </div>
              </div>
            ) : (
              <>
                <div className="no-scrollbar flex-1 overflow-y-auto px-5 sm:px-6">
                  {detailedCart.map(({ product, size, qty, unitPrice }) => (
                    <div key={`${product.id}-${size}`} className="grid grid-cols-[86px_1fr] gap-4 border-b border-ink/10 py-5">
                      <Link onClick={() => setCartOpen(false)} to={`/product/${product.slug}`} className="overflow-hidden rounded-[7px] bg-white">
                        <img src={product.image} alt={product.name} className="h-28 w-full object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-col">
                        <div className="flex justify-between gap-3">
                          <div>
                            <Link onClick={() => setCartOpen(false)} to={`/product/${product.slug}`} className="text-sm font-semibold uppercase tracking-wide">{product.name}</Link>
                            <p className="mt-1 text-xs text-ink/50">{size} · {product.type}</p>
                          </div>
                          <button onClick={() => removeFromCart(product.id, size)} className="self-start text-ink/40 hover:text-wine" aria-label="Remove"><Trash2 size={16} /></button>
                        </div>
                        <div className="mt-auto flex items-end justify-between pt-4">
                          <div className="flex h-9 items-center rounded-[7px] border border-ink/20 bg-white">
                            <button onClick={() => updateQty(product.id, size, qty - 1)} className="grid h-full w-9 place-items-center"><Minus size={13} /></button>
                            <span className="min-w-8 text-center text-xs">{qty}</span>
                            <button onClick={() => updateQty(product.id, size, qty + 1)} className="grid h-full w-9 place-items-center"><Plus size={13} /></button>
                          </div>
                          <p className="text-sm font-semibold">${(unitPrice * qty).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-ink/10 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between text-sm"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
                  <p className="mt-2 text-xs leading-5 text-ink/40">Shipping and taxes are calculated at checkout. Complimentary shipping applies over $150.</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <Link onClick={() => setCartOpen(false)} to="/cart" className="btn-secondary">View bag</Link>
                    <Link onClick={() => setCartOpen(false)} to="/checkout" className="btn-primary">Checkout</Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
