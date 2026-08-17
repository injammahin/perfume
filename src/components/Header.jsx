import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, UserRound, X, ChevronDown, ArrowRight } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import AnnouncementBar from './AnnouncementBar'
import { useScrollDirection } from '../hooks/useScrollDirection'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'

const navGroups = [
  {
    label: 'Perfumes',
    path: '/shop',
    items: [
      ['All fragrances', '/shop'],
      ['Floral', '/shop?category=Floral'],
      ['Woody', '/shop?category=Woody'],
      ['Amber', '/shop?category=Amber'],
      ['Fresh & citrus', '/shop?category=Fresh'],
    ],
  },
  {
    label: 'Body & Home',
    path: '/shop?category=Body',
    items: [
      ['Perfumed body oils', '/shop?category=Body'],
      ['Scented candles', '/shop?category=Home'],
      ['Reed diffusers', '/shop?category=Home'],
      ['Ritual sets', '/collections'],
    ],
  },
  {
    label: 'Collections',
    path: '/collections',
    items: [
      ['Desert Rituals', '/collections#desert-rituals'],
      ['Midnight Botanica', '/collections#midnight-botanica'],
      ['Atelier Essentials', '/collections#atelier-essentials'],
      ['Coastal Studies', '/collections#coastal-studies'],
    ],
  },
  { label: 'Gift Sets', path: '/shop?collection=Gift Sets', items: [] },
  { label: 'Our Story', path: '/about', items: [] },
]

function DesktopNav() {
  const [open, setOpen] = useState(null)

  return (
    <nav className="hidden items-center justify-center gap-7 xl:flex">
      {navGroups.map((group) => (
        <div
          key={group.label}
          className="relative"
          onMouseEnter={() => group.items.length && setOpen(group.label)}
          onMouseLeave={() => setOpen(null)}
        >
          <NavLink
            to={group.path}
            className={({ isActive }) => `group flex items-center gap-1 py-5 text-[11px] font-semibold uppercase tracking-[.12em] transition ${isActive ? 'text-forest' : 'text-ink/75 hover:text-ink'}`}
          >
            {group.label}
            {group.items.length > 0 && <ChevronDown size={13} className="transition group-hover:rotate-180" />}
          </NavLink>
          <AnimatePresence>
            {open === group.label && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: .18 }}
                className="absolute left-1/2 top-full w-64 -translate-x-1/2 rounded-[7px] border border-ink/10 bg-white p-2 shadow-soft"
              >
                {group.items.map(([label, path]) => (
                  <Link key={label} to={path} className="flex items-center justify-between rounded-[6px] px-4 py-3 text-sm text-ink/70 transition hover:bg-bone hover:text-ink">
                    {label}<ArrowRight size={14} />
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  )
}

function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = query.trim().length > 1
    ? products.filter((p) => `${p.name} ${p.collection} ${p.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : products.slice(0, 4)

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} className="mx-auto mt-4 w-[calc(100%-2rem)] max-w-3xl rounded-[7px] bg-white p-5 shadow-lift sm:mt-10 sm:p-7">
            <div className="flex items-center gap-3 border-b border-ink/20 pb-4">
              <Search size={20} />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search fragrance, note, collection..." className="w-full bg-transparent text-base outline-none sm:text-lg" />
              <button onClick={onClose} aria-label="Close search"><X size={22} /></button>
            </div>
            <div className="pt-4">
              <p className="eyebrow mb-3">{query ? 'Search results' : 'Popular now'}</p>
              <div className="grid gap-2">
                {results.map((product) => (
                  <button key={product.id} onClick={() => { onClose(); navigate(`/product/${product.slug}`) }} className="flex items-center gap-4 rounded-[7px] p-2 text-left transition hover:bg-bone">
                    <img src={product.image} alt="" className="h-16 w-14 rounded-[6px] object-cover" />
                    <span className="flex-1">
                      <span className="block text-sm font-semibold uppercase tracking-wide">{product.name}</span>
                      <span className="text-xs text-ink/50">{product.collection}</span>
                    </span>
                    <span className="text-sm font-medium">${product.price}</span>
                  </button>
                ))}
              </div>
              {query && results.length === 0 && <p className="py-8 text-center text-sm text-ink/50">No matching fragrances found.</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button aria-label="Close menu backdrop" onClick={onClose} className="fixed inset-0 z-[80] bg-ink/40 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 28, stiffness: 270 }} className="fixed inset-y-0 left-0 z-[90] w-[88%] max-w-sm bg-bone p-6 xl:hidden">
            <div className="mb-10 flex items-center justify-between">
              <Link onClick={onClose} to="/" className="text-lg font-semibold tracking-[.18em]">AFROBEAUTY</Link>
              <button onClick={onClose}><X /></button>
            </div>
            <nav className="space-y-1">
              {navGroups.map((group) => (
                <Link key={group.label} onClick={onClose} to={group.path} className="flex items-center justify-between border-b border-ink/10 py-4 text-sm font-semibold uppercase tracking-[.12em]">
                  {group.label}<ArrowRight size={16} />
                </Link>
              ))}
            </nav>
            <div className="mt-10 grid grid-cols-2 gap-3 text-xs uppercase tracking-wider text-ink/60">
              <Link to="/wishlist" onClick={onClose}>Wishlist</Link>
              <Link to="/contact" onClick={onClose}>Contact</Link>
              <Link to="/about" onClick={onClose}>About</Link>
              <Link to="/journal" onClick={onClose}>Journal</Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default function Header() {
  const direction = useScrollDirection()
  const location = useLocation()
  const { cartCount, wishlist, setCartOpen } = useStore()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.header
        animate={{ y: direction === 'down' ? '-100%' : 0 }}
        transition={{ duration: .36, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-bone/95 shadow-[0_6px_26px_rgba(17,20,18,.04)] backdrop-blur-xl"
      >
        <AnnouncementBar />
        <div className="container-page grid h-[74px] grid-cols-[1fr_auto_1fr] items-center sm:h-[84px]">
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => setMobileOpen(true)} className="rounded-full p-2 transition hover:bg-ink/5 xl:hidden" aria-label="Open menu"><Menu size={20} /></button>
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2 transition hover:bg-ink/5" aria-label="Search"><Search size={20} /></button>
            <Link to="/account" className="hidden rounded-full p-2 transition hover:bg-ink/5 sm:block" aria-label="Account"><UserRound size={20} /></Link>
          </div>

          <div className="text-center xl:hidden">
            <Link to="/" className="text-base font-semibold tracking-[.18em] sm:text-xl">AFROBEAUTYSHOP</Link>
          </div>

          <div className="hidden xl:block">
            <DesktopNav />
          </div>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <Link to="/wishlist" className="relative rounded-full p-2 transition hover:bg-ink/5" aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[9px] text-white">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setCartOpen(true)} className="relative rounded-full p-2 transition hover:bg-ink/5" aria-label="Shopping bag">
              <ShoppingBag size={20} />
              <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-forest px-1 text-[9px] text-white">{cartCount}</span>
            </button>
          </div>
        </div>
        <div className="hidden border-t border-ink/10 xl:block">
          <div className="container-page flex h-12 items-center justify-between">
            <Link to="/" className="text-xl font-semibold tracking-[.22em]">AFROBEAUTYSHOP</Link>
            <div className="flex items-center gap-7 text-[10px] font-semibold uppercase tracking-[.14em] text-ink/60">
              <span>Free shipping $150+</span>
              <span>Complimentary samples</span>
              <span>Secure checkout</span>
            </div>
          </div>
        </div>
      </motion.header>
      <div className="h-[108px] sm:h-[118px] xl:h-[166px]" />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
