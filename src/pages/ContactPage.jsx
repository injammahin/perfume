import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import PageShell from '../components/PageShell'
import { useStore } from '../context/StoreContext'

export default function ContactPage() {
  const { notify } = useStore()
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    notify('Message sent in demo mode')
    e.currentTarget.reset()
  }
  return (
    <PageShell>
      <section className="container-page py-8 sm:py-12">
        <div className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-2 lg:items-end">
          <div><p className="eyebrow">We are here</p><h1 className="mt-3 display-title">Contact</h1></div>
          <p className="max-w-xl text-sm leading-7 text-ink/60 lg:justify-self-end">Need help choosing a fragrance, checking an order or building a gift? Send us a note and our studio team will point you in the right direction.</p>
        </div>
      </section>

      <section className="container-page grid gap-5 pb-20 lg:grid-cols-[.75fr_1.25fr]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {[
            [Mail, 'Email', 'hello@afrobeautyshop.com', 'Replies within one business day'],
            [MessageCircle, 'Live chat', 'Mon–Fri, 9am–6pm', 'Fragrance and order support'],
            [Phone, 'Studio line', '+44 20 5550 1280', 'International support'],
            [MapPin, 'Showroom', '18 Atelier Row, London', 'By appointment'],
          ].map(([Icon, title, value, note]) => <div key={title} className="rounded-[7px] border border-ink/10 bg-white p-6"><Icon size={20} /><p className="mt-8 text-[10px] font-semibold uppercase tracking-[.15em] text-ink/40">{title}</p><p className="mt-2 font-display text-2xl">{value}</p><p className="mt-1 text-xs text-ink/40">{note}</p></div>)}
        </div>

        <form onSubmit={submit} className="rounded-[7px] bg-white p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">Send a message</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Tell us what you need.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Name</span><input required className="field" placeholder="Your name" /></label><label><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Email</span><input required type="email" className="field" placeholder="you@example.com" /></label></div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Phone</span><input className="field" placeholder="Optional" /></label><label><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Subject</span><select className="field"><option>Fragrance advice</option><option>Order support</option><option>Returns</option><option>Wholesale</option><option>Press</option></select></label></div>
          <label className="mt-4 block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Message</span><textarea required rows="7" className="w-full rounded-[7px] border border-ink/20 bg-white p-4 text-sm outline-none focus:border-forest focus:ring-2 focus:ring-forest/10" placeholder="How can we help?" /></label>
          <label className="mt-4 flex items-start gap-3 text-xs leading-5 text-ink/50"><input required type="checkbox" className="mt-1 accent-[#17372D]" /> I agree that this demo form may display a success state locally. No message is actually transmitted.</label>
          <button className="btn-primary mt-6">Send message</button>
          {sent && <p className="mt-4 text-xs text-forest">Thanks — the demo form was submitted successfully.</p>}
        </form>
      </section>
    </PageShell>
  )
}
