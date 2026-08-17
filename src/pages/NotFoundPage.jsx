import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function NotFoundPage() {
  return <PageShell><section className="container-page grid min-h-[620px] place-items-center py-16 text-center"><div><p className="font-display text-[110px] leading-none text-sand sm:text-[160px]">404</p><h1 className="-mt-8 font-display text-5xl sm:text-6xl">This trail went quiet.</h1><p className="mt-4 text-sm text-ink/50">The page you were looking for is no longer here.</p><Link to="/" className="btn-primary mt-7"><ArrowLeft size={15} /> Back home</Link></div></section></PageShell>
}
