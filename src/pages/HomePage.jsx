import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import Newsletter from '../components/Newsletter'
import { collections, editorialImages, featuredProducts } from '../data/products'

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function HomePage() {
  return (
    <PageShell>
      <section className="container-page pt-3 sm:pt-6">
        <div className="grain relative min-h-[650px] overflow-hidden rounded-[7px] bg-[#1a1412] text-white sm:min-h-[700px] lg:min-h-[730px]">
          <img src={editorialImages.hero} alt="Luxury perfume in a dark editorial setting" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-75" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,9,8,.90)_0%,rgba(10,9,8,.64)_42%,rgba(10,9,8,.14)_72%,rgba(10,9,8,.2)_100%)]" />
          <div className="relative z-10 flex min-h-[650px] max-w-3xl flex-col justify-end px-6 pb-10 pt-16 sm:min-h-[700px] sm:px-10 sm:pb-14 lg:min-h-[730px] lg:px-16 lg:pb-16">
            <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ delay: .1 }} className="text-[10px] font-semibold uppercase tracking-[.24em] text-white/60">New chapter · Desert Rituals 02</motion.p>
            <motion.h1 variants={fadeUp} initial="hidden" animate="show" transition={{ delay: .18 }} className="mt-5 font-display text-[58px] leading-[.88] sm:text-[78px] lg:text-[104px]">
              Scent with<br />a point of view.
            </motion.h1>
            <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ delay: .28 }} className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              Afrobeautyshop explores sun, shadow and memory through modern perfume. Intimate compositions, tactile materials, no unnecessary noise.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: .36 }} className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex min-h-12 items-center gap-3 rounded-[7px] bg-white px-6 text-xs font-semibold uppercase tracking-[.13em] text-ink transition hover:-translate-y-0.5 hover:bg-sand">Shop fragrances <ArrowRight size={15} /></Link>
              <Link to="/collections" className="inline-flex min-h-12 items-center gap-3 rounded-[7px] border border-white/25 px-6 text-xs font-semibold uppercase tracking-[.13em] transition hover:bg-white hover:text-ink">Explore the collection</Link>
            </motion.div>
          </div>
          <div className="absolute bottom-5 right-5 hidden rounded-[7px] border border-white/20 bg-black/20 p-4 backdrop-blur-md md:block">
            <p className="text-[9px] uppercase tracking-[.2em] text-white/60">Featured note</p>
            <p className="mt-1 font-display text-2xl">Saffron / Rose / Cedar</p>
          </div>
        </div>
      </section>

      <section className="container-page py-7">
        <div className="grid divide-y divide-ink/10 rounded-[7px] border border-ink/10 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ['01', 'Small-batch compositions', 'Designed for character, not consensus.'],
            ['02', 'Complimentary samples', 'Two samples with every fragrance order.'],
            ['03', 'Thoughtful delivery', 'Free express shipping on orders over $150.'],
          ].map(([n, title, text]) => (
            <div key={n} className="flex gap-4 p-5 sm:p-6">
              <span className="font-display text-2xl text-gold">{n}</span>
              <div><p className="text-xs font-semibold uppercase tracking-[.11em]">{title}</p><p className="mt-1 text-xs leading-5 text-ink/40">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading eyebrow="Most reached for" title="Bestsellers" description="Distinctive signatures for skin, space and memory. Start with the scents our community returns to most." link="/shop" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {featuredProducts.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>

      <section className="container-page py-10 sm:py-16">
        <div className="grid min-h-[620px] overflow-hidden rounded-[7px] bg-forest text-white lg:grid-cols-[.84fr_1.16fr]">
          <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:p-14">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-white/50">Find your frequency</p>
              <h2 className="mt-4 font-display text-5xl leading-[.92] sm:text-6xl">Choose by feeling, not by formula.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/60">Some days call for brightness. Others need smoke, skin or petals after dark. Start with the atmosphere you want to carry.</p>
            </div>
            <Link to="/shop" className="mt-10 inline-flex w-fit items-center gap-3 border-b border-white/25 pb-2 text-xs font-semibold uppercase tracking-[.14em] hover:border-white">Find your scent <ArrowDownRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 border-t border-white/10 lg:border-l lg:border-t-0">
            {[
              ['01', 'Luminous', 'Citrus · Neroli · Tea'],
              ['02', 'Sensual', 'Musk · Amber · Vanilla'],
              ['03', 'Grounded', 'Cedar · Vetiver · Oud'],
              ['04', 'Floral', 'Rose · Jasmine · Iris'],
            ].map(([n, title, notes], i) => (
              <Link to={`/shop?mood=${title}`} key={title} className={`group flex min-h-[250px] flex-col justify-between p-6 transition hover:bg-white hover:text-ink sm:p-8 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10' : ''}`}>
                <span className="text-[10px] tracking-[.2em] opacity-50">{n}</span>
                <div>
                  <p className="font-display text-4xl sm:text-5xl">{title}</p>
                  <p className="mt-2 text-xs opacity-55">{notes}</p>
                </div>
                <ArrowRight className="self-end opacity-40 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading eyebrow="Worlds of scent" title="Featured collections" link="/collections" />
        <div className="grid gap-4 lg:grid-cols-12">
          {collections.map((collection, index) => (
            <Link key={collection.name} to="/collections" className={`image-zoom group relative min-h-[420px] overflow-hidden rounded-[7px] ${index === 0 ? 'lg:col-span-5' : index === 1 ? 'lg:col-span-4' : 'lg:col-span-3'}`}>
              <img src={collection.image} alt={collection.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div className={`absolute inset-0 ${collection.tone === 'light' ? 'bg-gradient-to-t from-black/60 via-transparent to-transparent' : 'bg-gradient-to-t from-black/70 via-black/5 to-black/10'}`} />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-white/60">Collection 0{index + 1}</p>
                <h3 className="mt-2 font-display text-4xl leading-none">{collection.name}</h3>
                <p className="mt-2 text-xs text-white/60">{collection.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          <div className="relative min-h-[540px] overflow-hidden rounded-[7px] bg-[#d7c8b8]">
            <img src={editorialImages.story} alt="Perfume bottle with botanical detail" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex min-h-[540px] flex-col justify-center rounded-[7px] bg-white p-7 sm:p-10 lg:p-14">
            <p className="eyebrow">The house</p>
            <h2 className="mt-4 font-display text-5xl leading-[.95] sm:text-6xl">Beauty is richer when it carries a story.</h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-ink/60">Our imagined atelier brings together perfumery traditions, contemporary design and a curiosity for materials connected to place. The result is expressive but easy to live with: fragrance as an everyday object of beauty.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">Our story</Link>
              <Link to="/journal" className="btn-secondary">Read the journal</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="relative overflow-hidden rounded-[7px] bg-[#d9d2c8] p-6 sm:p-10 lg:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.14em]"><Sparkles size={13} /> Gift edit</div>
              <h2 className="font-display text-5xl leading-[.94] sm:text-7xl">Three moods.<br />One beautiful box.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-ink/60">A considered discovery set with three 15 ml fragrances, a reusable travel sleeve and a handwritten note option.</p>
              <Link to="/shop" className="btn-primary mt-7">Shop gift sets</Link>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {featuredProducts.slice(4, 7).map((product, i) => <img key={product.id} src={product.image} alt={product.name} className={`w-full rounded-[7px] bg-white shadow-soft ${i === 1 ? '-translate-y-6' : i === 2 ? 'translate-y-4' : ''}`} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading eyebrow="Notes & materials" title="From the journal" link="/journal" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['01', 'Why skin musk feels so personal', 'The quiet chemistry behind fragrances that seem to become part of you.'],
            ['02', 'A field guide to modern rose', 'Metallic, green, jammy, mineral: one flower, many possible personalities.'],
            ['03', 'How to build a scent wardrobe', 'A practical way to choose fragrances for weather, mood and occasion.'],
          ].map(([n, title, copy]) => (
            <Link to="/journal" key={n} className="group rounded-[7px] border border-ink/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
              <span className="text-[10px] tracking-[.2em] text-gold">FIELD NOTE {n}</span>
              <h3 className="mt-10 font-display text-3xl leading-none sm:text-4xl">{title}</h3>
              <p className="mt-4 text-xs leading-6 text-ink/50">{copy}</p>
              <ArrowRight className="mt-8 transition group-hover:translate-x-1" size={19} />
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </PageShell>
  )
}
