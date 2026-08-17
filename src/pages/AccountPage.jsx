import { useState } from 'react'
import { ArrowRight, UserRound } from 'lucide-react'
import PageShell from '../components/PageShell'
import { useStore } from '../context/StoreContext'

export default function AccountPage() {
  const [mode, setMode] = useState('login')
  const { notify } = useStore()
  const submit = (e) => { e.preventDefault(); notify(`${mode === 'login' ? 'Signed in' : 'Account created'} in demo mode`) }
  return (
    <PageShell>
      <section className="container-page grid min-h-[650px] place-items-center py-12">
        <div className="w-full max-w-lg rounded-[7px] bg-white p-6 shadow-soft sm:p-9">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-bone"><UserRound /></div>
          <p className="eyebrow mt-6 text-center">Private client area</p><h1 className="mt-2 text-center font-display text-5xl">{mode === 'login' ? 'Welcome back.' : 'Create an account.'}</h1>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === 'register' && <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Name</span><input required className="field" placeholder="Your name" /></label>}
            <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Email</span><input required type="email" className="field" placeholder="you@example.com" /></label>
            <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-ink/50">Password</span><input required type="password" className="field" placeholder="••••••••" /></label>
            <button className="btn-primary w-full">{mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={14} /></button>
          </form>
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="mt-5 w-full text-center text-xs text-ink/50 underline underline-offset-5">{mode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}</button>
          <p className="mt-7 border-t border-ink/10 pt-5 text-center text-[10px] leading-5 text-ink/40">Static demo only. Credentials are not transmitted or stored.</p>
        </div>
      </section>
    </PageShell>
  )
}
