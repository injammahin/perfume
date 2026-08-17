import { motion } from 'framer-motion'

export default function PageShell({ children, className = '' }) {
  return (
    <motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }} className={className}>
      {children}
    </motion.main>
  )
}
