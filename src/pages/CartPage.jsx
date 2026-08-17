import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { useStore } from '../context/StoreContext'

export default function CartPage() {
  const { detailedCart, subtotal, updateQty, removeFromCart } = useStore()
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12
  const total = subtotal + shipping

  return (
    <PageShell>
      <section className="container-page py-8 sm:py-12">
        <div className="border-b border-ink/10 pb-8">
          <p className="eyebrow">Your selection</p>
          <h1 className="mt-3 display-title">Shopping bag</h1>
        </div>

        {detailedCart.length === 0 ? (
          <div className="grid min-h-[480px] place-items-center text-center">
            <div><h2 className="font-display text-5xl">Nothing here yet.</h2><p className="mt-3 text-sm text-ink/50">Your next signature scent is waiting in the fragrance library.</p><Link to="/shop" className="btn-primary mt-7">Explore perfumes</Link></div>
          </div>
        ) : (
          <div className="grid gap-10 py-8 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
            <div>
              {detailedCart.map(({ product, size, qty, unitPrice }) => (
                <div key={`${product.id}-${size}`} className="grid grid-cols-[110px_1fr] gap-4 border-b border-ink/10 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <Link to={`/product/${product.slug}`} className="overflow-hidden rounded-[7px] bg-white"><img src={product.image} alt={product.name} className="aspect-[4/5] h-full w-full object-cover" /></Link>
                  <div className="flex min-w-0 flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div><Link to={`/product/${product.slug}`} className="text-sm font-semibold uppercase tracking-[.08em] sm:text-base">{product.name}</Link><p className="mt-1 text-xs text-ink/40">{product.collection} · {product.type}</p></div>
                        <button onClick={() => removeFromCart(product.id, size)} className="text-ink/30 hover:text-wine"><Trash2 size={17} /></button>
                      </div>
                      <p className="mt-4 text-xs">Size: <strong>{size}</strong></p>
                    </div>
                    <div className="flex items-end justify-between gap-3 pt-5">
                      <div className="flex h-10 items-center rounded-[7px] border border-ink/20 bg-white"><button onClick={() => updateQty(product.id, size, qty - 1)} className="grid h-10 w-10 place-items-center"><Minus size={13} /></button><span className="w-8 text-center text-xs">{qty}</span><button onClick={() => updateQty(product.id, size, qty + 1)} className="grid h-10 w-10 place-items-center"><Plus size={13} /></button></div>
                      <p className="text-sm font-semibold">${(unitPrice * qty).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
              <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] underline underline-offset-6">Continue shopping <ArrowRight size={14} /></Link>
            </div>

            <aside>
              <div className="sticky top-44 rounded-[7px] bg-white p-6 shadow-soft sm:p-7">
                <p className="eyebrow">Order summary</p>
                <div className="mt-5 space-y-4 border-b border-ink/10 pb-5 text-sm"><div className="flex justify-between"><span className="text-ink/60">Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="flex justify-between"><span className="text-ink/60">Shipping</span><span>{shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span></div></div>
                {subtotal < 150 && <div className="mt-5 rounded-[7px] bg-bone p-4"><p className="text-xs leading-5 text-ink/60">Add <strong>${(150 - subtotal).toFixed(2)}</strong> more for complimentary express shipping.</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand"><div className="h-full bg-forest" style={{ width: `${Math.min(100, subtotal / 150 * 100)}%` }} /></div></div>}
                <label className="mt-5 block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/40">Promo code</span><div className="flex gap-2"><input className="field" placeholder="AFRO10" /><button className="btn-secondary px-4">Apply</button></div></label>
                <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5"><span className="font-semibold">Total</span><span className="text-lg font-semibold">${total.toFixed(2)}</span></div>
                <Link to="/checkout" className="btn-primary mt-5 w-full">Secure checkout</Link>
                <p className="mt-4 text-center text-[10px] leading-5 text-ink/40">Taxes calculated at checkout · Encrypted payment · Easy 14-day returns</p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageShell>
  )
}
