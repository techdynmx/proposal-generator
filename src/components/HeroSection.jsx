import { motion } from 'framer-motion'

const FEATURES = [
  { icon: '✦', label: 'Claude AI', desc: 'Powered by Anthropic' },
  { icon: '◈', label: '8 Sections', desc: 'Complete structure' },
  { icon: '⬡', label: 'PDF Export', desc: 'Download instantly' },
  { icon: '◎', label: 'Custom Tone', desc: 'Formal to bold' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function HeroSection({ onStart }) {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">

      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[140px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-700/6 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/4 blur-[100px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        {/* Badge */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Powered by Claude AI
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.12] tracking-tight mb-6"
        >
          Create{' '}
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
            Winning Proposals
          </span>
          <br />
          in Seconds
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl mb-10"
        >
          Stop spending hours writing proposals. Let AI craft professional,
          client-ready business proposals tailored to your exact requirements —
          in under a minute.
        </motion.p>

        {/* CTA */}
        <motion.div variants={item}>
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-base tracking-wide shadow-[0_0_40px_rgba(99,102,241,0.4)] hover:shadow-[0_0_56px_rgba(99,102,241,0.55)] transition-shadow duration-300 cursor-pointer"
          >
            <span className="relative z-10">Create Your Proposal →</span>
          </motion.button>
          <p className="text-xs text-gray-600 mt-3">Free to use · No sign-up required</p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={item}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-16 w-full max-w-2xl"
        >
          {FEATURES.map((f) => (
            <div
              key={f.label}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors"
            >
              <span className="text-2xl text-blue-400">{f.icon}</span>
              <span className="text-white text-sm font-semibold">{f.label}</span>
              <span className="text-gray-500 text-xs">{f.desc}</span>
            </div>
          ))}
        </motion.div>

        {/* Built by */}
        <motion.p
          variants={item}
          className="text-xs text-gray-600 mt-14"
        >
          Built by{' '}
          <span className="text-gray-400 font-medium">Tech Dynamics</span>
          {' '}· AI Tools Consultancy
        </motion.p>
      </motion.div>
    </div>
  )
}
