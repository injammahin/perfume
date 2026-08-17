import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Newsletter from '../components/Newsletter'
import { editorialImages } from '../data/products'

const articles = [
  { tag: 'Materials', title: 'Why skin musk feels so personal', copy: 'A quiet look at musks, diffusion and why some fragrances seem to become part of you.', image: editorialImages.story },
  { tag: 'Field notes', title: 'A field guide to modern rose', copy: 'Metallic, green, jammy, mineral: one familiar flower with many possible personalities.', image: editorialImages.ritual },
  { tag: 'Ritual', title: 'How to build a scent wardrobe', copy: 'A practical approach to choosing fragrances for season, mood, setting and memory.', image: editorialImages.hero },
  { tag: 'Ingredients', title: 'The warmth of saffron', copy: 'Dry, leathery, metallic and glowing — why saffron adds lift as much as it adds warmth.', image: '/images/editorial/supplied-crystals.jpg' },
  { tag: 'Design', title: 'The perfume bottle as an object', copy: 'Why weight, proportion and tactility matter before the first spray even reaches skin.', image: '/images/editorial/pexels-flatlay.jpg' },
  { tag: 'Care', title: 'Make your fragrance last beautifully', copy: 'Storage, application and layering habits that preserve character without overthinking it.', image: '/images/editorial/supplied-coastal.jpg' },
]

export default function JournalPage() {
  return (
    <PageShell>
      <section className="container-page py-8 sm:py-12">
        <div className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-2 lg:items-end"><div><p className="eyebrow">Notes from the atelier</p><h1 className="mt-3 display-title">Journal</h1></div><p className="max-w-lg text-sm leading-7 text-ink/60 lg:justify-self-end">Ingredients, rituals, design and the small details that shape the way we experience scent.</p></div>
      </section>
      <section className="container-page pb-20">
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => <article key={article.title} className={`group ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
            <div className={`image-zoom overflow-hidden rounded-[7px] bg-sand ${index === 0 ? 'aspect-[16/8.4]' : 'aspect-[4/3]'}`}><img src={article.image} alt="" className="h-full w-full object-cover" /></div>
            <p className="eyebrow mt-5">{article.tag}</p><h2 className={`mt-2 font-display leading-none ${index === 0 ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'}`}>{article.title}</h2><p className="mt-3 max-w-xl text-xs leading-6 text-ink/50">{article.copy}</p><Link to="/journal" className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.13em]">Read story <ArrowRight size={14} className="transition group-hover:translate-x-1" /></Link>
          </article>)}
        </div>
      </section>
      <Newsletter />
    </PageShell>
  )
}
