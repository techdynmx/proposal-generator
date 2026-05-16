import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STAGES = [
  'Analyzing your project brief…',
  'Drafting the executive summary…',
  'Mapping scope and deliverables…',
  'Building timeline & milestones…',
  'Structuring the investment plan…',
  'Finalizing your proposal…',
]

export default function LoadingScreen() {
  const [stageIndex, setStageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIndex((i) => (i + 1) % STAGES.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 bg-[#0D0D0D] flex flex-col items-center justify-center z-[60]"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[120px]" />
        <div className="absolute w-[300px] h-[300px] rounded-full bg-violet-600/8 blur-[80px]" />
      </div>

      {/* Orb */}
      <div className="relative mb-12">
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          className="absolute inset-0 m-auto w-32 h-32 rounded-full border border-blue-500/20"
          style={{ top: '-8px', left: '-8px', width: '112px', height: '112px' }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400" />
        </motion.div>

        {/* Inner rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
          className="absolute inset-0 m-auto rounded-full border border-violet-500/20"
          style={{ top: '8px', left: '8px', width: '80px', height: '80px' }}
        >
          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-violet-400" />
        </motion.div>

        {/* Core orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-violet-700 shadow-[0_0_48px_rgba(99,102,241,0.5)] flex items-center justify-center"
        >
          <motion.span
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-3xl"
          >
            ✦
          </motion.span>
        </motion.div>
      </div>

      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl font-bold text-white mb-3"
      >
        Crafting your proposal
      </motion.h2>

      {/* Cycling stage text */}
      <div className="h-6 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={stageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="text-sm text-gray-400"
          >
            {STAGES[stageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mt-8">
        {STAGES.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              backgroundColor:
                i === stageIndex
                  ? 'rgba(99,102,241,1)'
                  : i < stageIndex
                  ? 'rgba(99,102,241,0.4)'
                  : 'rgba(255,255,255,0.1)',
              scale: i === stageIndex ? 1.3 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="w-1.5 h-1.5 rounded-full"
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-xs text-gray-600 mt-10"
      >
        Powered by Claude AI · Tech Dynamics
      </motion.p>
    </motion.div>
  )
}
