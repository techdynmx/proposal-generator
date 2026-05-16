import { motion } from 'framer-motion'

const BUDGETS = ['Under ₹25K', '₹25K – ₹50K', '₹50K – ₹1L', '₹1L+']
const TIMELINES = ['1 Week', '2 Weeks', '1 Month', '2 Months', 'Custom']
const TONES = ['Formal', 'Friendly-Professional', 'Bold & Confident']

const inputClass =
  'w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all duration-200'

const labelClass =
  'block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider'

export default function StepTwo({ data, onChange, direction }) {
  const handle = (field) => (e) => onChange(field, e.target.value)

  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: direction === 'forward' ? 40 : -40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction === 'forward' ? -40 : 40 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="space-y-5"
    >
      <div>
        <label className={labelClass}>Project Title</label>
        <input
          type="text"
          placeholder="e.g. E-commerce Website Redesign"
          value={data.projectTitle}
          onChange={handle('projectTitle')}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Project Scope</label>
        <textarea
          rows={4}
          placeholder="Describe what needs to be done — goals, deliverables, requirements..."
          value={data.projectScope}
          onChange={handle('projectScope')}
          className={`${inputClass} resize-none leading-relaxed`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Budget Range</label>
          <div className="relative">
            <select
              value={data.budget}
              onChange={handle('budget')}
              className={`${inputClass} appearance-none cursor-pointer`}
            >
              <option value="" disabled className="bg-[#1a1a1a]">
                Select budget
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b} className="bg-[#1a1a1a]">
                  {b}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              ▾
            </span>
          </div>
        </div>

        <div>
          <label className={labelClass}>Timeline</label>
          <div className="relative">
            <select
              value={data.timeline}
              onChange={handle('timeline')}
              className={`${inputClass} appearance-none cursor-pointer`}
            >
              <option value="" disabled className="bg-[#1a1a1a]">
                Select timeline
              </option>
              {TIMELINES.map((t) => (
                <option key={t} value={t} className="bg-[#1a1a1a]">
                  {t}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              ▾
            </span>
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass}>Proposal Tone</label>
        <div className="grid grid-cols-3 gap-2">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange('tone', t)}
              className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all duration-200 cursor-pointer ${
                data.tone === t
                  ? 'border-blue-500/70 bg-blue-500/10 text-blue-300 shadow-[0_0_12px_rgba(59,130,246,0.2)]'
                  : 'border-white/10 bg-black/20 text-gray-400 hover:border-white/20 hover:text-gray-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
