import { motion } from 'framer-motion'

const INDUSTRIES = [
  'Web Development',
  'AI Tools',
  'Marketing',
  'Design',
  'Consulting',
  'Other',
]

const inputClass =
  'w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all duration-200'

const labelClass = 'block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider'

export default function StepOne({ data, onChange }) {
  const handle = (field) => (e) => onChange(field, e.target.value)

  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="space-y-5"
    >
      <div>
        <label className={labelClass}>Your Business Name</label>
        <input
          type="text"
          placeholder="e.g. Tech Dynamics"
          value={data.businessName}
          onChange={handle('businessName')}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Your Service / Industry</label>
        <div className="relative">
          <select
            value={data.industry}
            onChange={handle('industry')}
            className={`${inputClass} appearance-none cursor-pointer`}
          >
            <option value="" disabled className="bg-[#1a1a1a]">
              Select an industry
            </option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind} className="bg-[#1a1a1a]">
                {ind}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
            ▾
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Your Name</label>
          <input
            type="text"
            placeholder="e.g. Rahul Sakaria"
            value={data.yourName}
            onChange={handle('yourName')}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Your Designation</label>
          <input
            type="text"
            placeholder="e.g. CEO & Founder"
            value={data.designation}
            onChange={handle('designation')}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Client Business Name</label>
        <input
          type="text"
          placeholder="e.g. Acme Corp"
          value={data.clientBusiness}
          onChange={handle('clientBusiness')}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Client Contact Name</label>
        <input
          type="text"
          placeholder="e.g. Jane Smith"
          value={data.clientContact}
          onChange={handle('clientContact')}
          className={inputClass}
        />
      </div>
    </motion.div>
  )
}
