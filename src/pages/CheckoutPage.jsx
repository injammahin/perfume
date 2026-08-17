import { useState } from 'react'
import { Check, CreditCard, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { useStore } from '../context/StoreContext'

function Field({ label, className = '', ...props }) {
  return <label className={className}><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">{label}</span><input {...props} className="field" /></label>
}

export default function CheckoutPage() {
  const { detailedCart, subtotal, clearCart, notify } = useStore()
  const navigate = useNavigate()
  const [payment, setPayment] = useState('card')
  const [shippingMethod, setShippingMethod] = useState(subtotal >= 150 ? 'express-free' : 'standard')
  const shipping = shippingMethod === 'priority' ? 22 : shippingMethod === 'standard' && subtotal < 150 ? 12 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const submit = (e) => {
    e.preventDefault()
    if (!detailedCart.length) return notify('Your bag is empty')
    clearCart()
    navigate('/order-success', { state: { total } })
  }

  return (
    <PageShell>
      <section className="container-page py-7 sm:py-10">
        <div className="mb-8 flex items-end justify-between border-b border-ink/10 pb-7">
          <div><p className="eyebrow">Secure checkout</p><h1 className="mt-2 font-display text-5xl sm:text-6xl">Complete your order</h1></div>
          <div className="hidden items-center gap-2 text-xs text-ink/40 sm:flex"><LockKeyhole size={15} /> Encrypted demo checkout</div>
        </div>

        <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_450px]">
          <div className="space-y-5">
            <section className="rounded-[7px] bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-xs text-white">1</span><h2 className="font-display text-3xl">Contact</h2></div>
              <Field required label="Email address" type="email" placeholder="you@example.com" />
              <label className="mt-4 flex items-center gap-3 text-xs text-ink/60"><input type="checkbox" defaultChecked className="accent-[#17372D]" /> Email me order and delivery updates</label>
            </section>

            <section className="rounded-[7px] bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-xs text-white">2</span><h2 className="font-display text-3xl">Delivery</h2></div>
              <div className="grid gap-4 sm:grid-cols-2"><Field required label="First name" placeholder="Amina" /><Field required label="Last name" placeholder="Mensah" /></div>
              <Field required label="Address" placeholder="12 Atelier Street" className="mt-4 block" />
              <Field label="Apartment, suite, etc." placeholder="Optional" className="mt-4 block" />
              <div className="mt-4 grid gap-4 sm:grid-cols-3"><Field required label="City" placeholder="London" /><Field required label="Postcode" placeholder="W1F 8AB" /><label><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Country</span><select className="field"><option>United Kingdom</option><option>United States</option><option>Ghana</option><option>Nigeria</option><option>France</option></select></label></div>
              <Field required label="Phone" placeholder="+44 20 0000 0000" className="mt-4 block" />

              <div className="mt-7 space-y-2">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Shipping method</p>
                {[
                  ['express-free', 'Express delivery', subtotal >= 150 ? 'Complimentary' : '$12.00', '2–4 business days'],
                  ['standard', 'Standard delivery', subtotal >= 150 ? 'Complimentary' : '$12.00', '4–6 business days'],
                  ['priority', 'Priority delivery', '$22.00', '1–2 business days'],
                ].map(([id, title, price, note]) => (
                  <label key={id} className={`flex cursor-pointer items-center gap-4 rounded-[7px] border p-4 ${shippingMethod === id ? 'border-forest bg-bone' : 'border-ink/10'}`}><input type="radio" name="shipping" checked={shippingMethod === id} onChange={() => setShippingMethod(id)} className="accent-[#17372D]" /><span className="flex-1"><span className="block text-xs font-semibold">{title}</span><span className="text-[10px] text-ink/40">{note}</span></span><span className="text-xs font-semibold">{price}</span></label>
                ))}
              </div>
            </section>

            <section className="rounded-[7px] bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-xs text-white">3</span><h2 className="font-display text-3xl">Payment</h2></div>
              <div className="grid grid-cols-3 gap-2">
                {['card', 'paypal', 'applepay'].map((method) => <button type="button" key={method} onClick={() => setPayment(method)} className={`rounded-[7px] border px-3 py-4 text-[10px] font-semibold uppercase tracking-[.1em] ${payment === method ? 'border-forest bg-bone' : 'border-ink/10'}`}>{method === 'applepay' ? 'Apple Pay' : method}</button>)}
              </div>
              {payment === 'card' && <div className="mt-5 rounded-[7px] bg-bone p-4 sm:p-5"><Field required label="Card number" placeholder="4242 4242 4242 4242" /><div className="mt-4 grid grid-cols-2 gap-4"><Field required label="Expiry" placeholder="MM / YY" /><Field required label="Security code" placeholder="CVC" /></div><Field required label="Name on card" placeholder="Amina Mensah" className="mt-4 block" /></div>}
              {payment !== 'card' && <div className="mt-5 rounded-[7px] bg-bone p-6 text-center text-sm text-ink/60">You will continue to {payment === 'paypal' ? 'PayPal' : 'Apple Pay'} after reviewing this demo order.</div>}
              <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-ink/60"><input type="checkbox" defaultChecked className="mt-1 accent-[#17372D]" /> Save my details for a faster checkout next time on this device.</label>
            </section>
          </div>

          <aside>
            <div className="sticky top-44 rounded-[7px] bg-forest p-5 text-white sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/50">Order summary</p>
              <div className="mt-5 max-h-[380px] space-y-4 overflow-y-auto pr-1">
                {detailedCart.length ? detailedCart.map(({ product, size, qty, unitPrice }) => <div key={`${product.id}-${size}`} className="grid grid-cols-[66px_1fr_auto] items-center gap-3"><div className="relative overflow-hidden rounded-[7px] bg-white"><img src={product.image} alt="" className="aspect-[4/5] w-full object-cover" /><span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[9px] text-white">{qty}</span></div><div><p className="text-xs font-semibold uppercase tracking-wide">{product.name}</p><p className="mt-1 text-[10px] text-white/40">{size}</p></div><span className="text-xs">${(unitPrice * qty).toFixed(0)}</span></div>) : <p className="py-8 text-center text-sm text-white/60">Your bag is empty.</p>}
              </div>
              <div className="mt-6 space-y-3 border-t border-white/20 pt-5 text-xs"><div className="flex justify-between text-white/60"><span>Subtotal</span><span className="text-white">${subtotal.toFixed(2)}</span></div><div className="flex justify-between text-white/60"><span>Shipping</span><span className="text-white">{shipping ? `$${shipping.toFixed(2)}` : 'Complimentary'}</span></div><div className="flex justify-between text-white/60"><span>Estimated tax</span><span className="text-white">${tax.toFixed(2)}</span></div></div>
              <div className="mt-5 flex items-end justify-between border-t border-white/20 pt-5"><span className="font-display text-2xl">Total</span><span className="text-xl font-semibold">${total.toFixed(2)}</span></div>
              <button type="submit" className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-[7px] bg-white px-5 py-4 text-xs font-semibold uppercase tracking-[.12em] text-forest transition hover:bg-sand"><CreditCard size={16} /> Place demo order</button>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 text-center"><div><ShieldCheck size={15} className="mx-auto" /><p className="mt-1 text-[8px] uppercase tracking-wider text-white/40">Secure</p></div><div><Check size={15} className="mx-auto" /><p className="mt-1 text-[8px] uppercase tracking-wider text-white/40">Samples</p></div><div><LockKeyhole size={15} className="mx-auto" /><p className="mt-1 text-[8px] uppercase tracking-wider text-white/40">Private</p></div></div>
            </div>
          </aside>
        </form>
      </section>
    </PageShell>
  )
}
