import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../context/StoreContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const { notify } = useStore()
  const submit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return notify('Please enter a valid email')
    notify('Welcome to the Afrobeautyshop journal')
    setEmail('')
  }
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[7px] bg-sand px-6 py-12 sm:px-10 lg:grid lg:grid-cols-[1fr_.8fr] lg:items-end lg:gap-16 lg:px-14 lg:py-16">
        <div>
          <p className="eyebrow">Private notes from the atelier</p>
          <h2 className="mt-3 font-display text-4xl leading-none sm:text-5xl">A quieter kind of newsletter.</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-ink/60">New releases, ingredient stories, gifting edits and early access. Sent thoughtfully, never endlessly.</p>
        </div>
        <form onSubmit={submit} className="mt-8 flex border-b border-ink/30 pb-2 lg:mt-0">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-ink/40" />
          <button className="grid h-12 w-12 place-items-center rounded-full transition hover:bg-ink hover:text-white" aria-label="Subscribe"><ArrowRight /></button>
        </form>
      </div>
    </section>
  )
}
