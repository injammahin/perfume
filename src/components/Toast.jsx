import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toast } = useStore()
  return (
    <AnimatePresence>
      {toast && (
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="fixed bottom-5 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-3 rounded-[7px] bg-ink px-4 py-3 text-xs font-medium text-white shadow-lift sm:text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10"><Check size={14} /></span>
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
