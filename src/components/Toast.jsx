import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ message, type = 'success', visible, onHide }) {
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(onHide, 3500)
    return () => clearTimeout(t)
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium shadow-xl backdrop-blur-md ${
              type === 'success'
                ? 'bg-[#111]/90 border-green-500/25 text-green-300'
                : 'bg-[#111]/90 border-red-500/25 text-red-300'
            }`}
          >
            <span className={`text-base ${type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {type === 'success' ? '✓' : '⚠'}
            </span>
            {message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
