import { motion } from 'framer-motion'
import { Check, PackageCheck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function OrderSuccessPage() {
  const { state } = useLocation()
  const order = `AFR-${String(Date.now()).slice(-6)}`
  return (
    <PageShell>
      <section className="container-page grid min-h-[650px] place-items-center py-16 text-center">
        <div className="max-w-2xl">
          <motion.div initial={{ scale: .6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-forest text-white"><PackageCheck size={34} /></motion.div>
          <p className="eyebrow mt-7">Order {order}</p>
          <h1 className="mt-4 font-display text-6xl leading-none sm:text-7xl">Your ritual is on its way.</h1>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-ink/60">This is a static demo checkout, so no payment was processed. In a production build, this screen would follow successful payment confirmation.</p>
          {state?.total && <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs"><Check size={14} /> Demo total ${state.total.toFixed(2)}</div>}
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/shop" className="btn-primary">Continue shopping</Link><Link to="/" className="btn-secondary">Back home</Link></div>
        </div>
      </section>
    </PageShell>
  )
}
