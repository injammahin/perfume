import { motion } from 'framer-motion'

const particles = [
  { x: -88, y: -28, delay: 0.05, size: 4 },
  { x: -64, y: 20, delay: 0.18, size: 6 },
  { x: -36, y: -52, delay: 0.28, size: 3 },
  { x: 46, y: -48, delay: 0.1, size: 5 },
  { x: 72, y: -10, delay: 0.34, size: 3 },
  { x: 86, y: 34, delay: 0.2, size: 5 },
  { x: 24, y: 60, delay: 0.42, size: 4 },
  { x: -46, y: 58, delay: 0.12, size: 3 },
]

export default function PerfumeLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-[#12261f] text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Loading AfroBeautyShop"
      role="status"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.14] perfume-loader-grid" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#b98163]/15 blur-[90px]" />
      <div className="pointer-events-none absolute -right-28 top-1/3 h-96 w-96 rounded-full bg-white/5 blur-[100px]" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative mb-8 h-36 w-32 sm:h-40 sm:w-36">
          {particles.map((particle, index) => (
            <motion.span
              key={index}
              className="absolute left-1/2 top-1/2 rounded-full bg-white/70"
              style={{ width: particle.size, height: particle.size }}
              initial={{ x: particle.x * 0.35, y: particle.y * 0.35, opacity: 0, scale: 0.4 }}
              animate={{
                x: [particle.x * 0.35, particle.x, particle.x * 1.15],
                y: [particle.y * 0.35, particle.y, particle.y - 12],
                opacity: [0, 0.6, 0],
                scale: [0.5, 1, 0.7],
              }}
              transition={{ duration: 1.8, delay: particle.delay, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}

          <motion.div
            className="absolute bottom-0 left-1/2 h-[106px] w-[78px] -translate-x-1/2 rounded-[14px_14px_10px_10px] border border-white/55 bg-white/[0.035] shadow-[0_18px_60px_rgba(0,0,0,.28)] backdrop-blur-sm"
            initial={{ y: 12, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute left-1/2 top-5 h-px w-12 -translate-x-1/2 bg-white/35" />
            <div className="absolute inset-x-3 top-9 rounded-[5px] border border-white/20 px-1 py-3 text-[7px] font-semibold uppercase tracking-[.25em] text-white/80">
              Afro<br />Beauty
            </div>
            <motion.div
              className="absolute inset-x-0 bottom-0 h-[34%] rounded-b-[9px] bg-[#c79a7b]/25"
              animate={{ height: ['31%', '39%', '31%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.div
            className="absolute left-1/2 top-1 h-9 w-14 -translate-x-1/2 rounded-[7px_7px_4px_4px] border border-white/55 bg-[#d1a16f]/25"
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.18, duration: 0.55 }}
          >
            <div className="mx-auto mt-2 h-px w-8 bg-white/30" />
            <div className="mx-auto mt-1.5 h-px w-8 bg-white/20" />
          </motion.div>

          <motion.span
            className="absolute left-[calc(50%+18px)] top-6 h-2 w-2 rounded-full bg-white/70"
            animate={{ x: [0, 22, 48], y: [0, -10, -20], opacity: [0, 0.85, 0], scale: [0.5, 1.05, 0.35] }}
            transition={{ duration: 1.15, repeat: Infinity, repeatDelay: 0.18, ease: 'easeOut' }}
          />
          <motion.span
            className="absolute left-[calc(50%+16px)] top-6 h-1.5 w-1.5 rounded-full bg-white/55"
            animate={{ x: [0, 32, 60], y: [0, 2, -6], opacity: [0, 0.65, 0] }}
            transition={{ duration: 1.2, delay: 0.16, repeat: Infinity, repeatDelay: 0.15, ease: 'easeOut' }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[.38em] text-white/55">A fragrance ritual</p>
          <h1 className="mt-3 font-display text-3xl tracking-[.12em] sm:text-4xl">AFROBEAUTYSHOP</h1>
        </motion.div>

        <div className="mt-7 h-px w-44 overflow-hidden bg-white/15 sm:w-52">
          <motion.div
            className="h-full bg-white/80"
            initial={{ x: '-100%' }}
            animate={{ x: '110%' }}
            transition={{ duration: 1.15, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </div>
    </motion.div>
  )
}
