import { Instagram, Mail, MapPin, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const groups = [
  { title: 'Shop', links: [['All perfumes', '/shop'], ['Collections', '/collections'], ['Gift sets', '/shop?collection=Gift Sets'], ['Wishlist', '/wishlist']] },
  { title: 'Discover', links: [['Our story', '/about'], ['Journal', '/journal'], ['Contact', '/contact'], ['Shipping & returns', '/shipping']] },
  { title: 'Help', links: [['FAQ', '/faq'], ['Privacy', '/privacy'], ['Terms', '/terms'], ['Account', '/account']] },
]

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="container-page grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.25fr_1.75fr] lg:gap-20 lg:py-20">
        <div>
          <Link to="/" className="text-2xl font-semibold tracking-[.18em] sm:text-3xl">AFROBEAUTYSHOP</Link>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/60">A contemporary fragrance house exploring memory, material and modern ritual through perfume, body and home scent.</p>
          <div className="mt-7 space-y-3 text-sm text-white/70">
            <a href="mailto:hello@afrobeautyshop.com" className="flex items-center gap-3 hover:text-white"><Mail size={16} />hello@afrobeautyshop.com</a>
            <span className="flex items-center gap-3"><MapPin size={16} />London · Accra · Online</span>
          </div>
          <div className="mt-7 flex gap-2">
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-forest"><Instagram size={17} /></a>
            <a href="#" aria-label="Editorial" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-forest"><MoveUpRight size={17} /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.2em] text-white/40">{group.title}</p>
              <ul className="space-y-3">
                {group.links.map(([label, path]) => <li key={label}><Link to={path} className="text-sm text-white/70 transition hover:text-white">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-[10px] uppercase tracking-[.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Afrobeautyshop. Concept storefront.</p>
          <p>Visa · Mastercard · Amex · Apple Pay · PayPal</p>
        </div>
      </div>
    </footer>
  )
}
