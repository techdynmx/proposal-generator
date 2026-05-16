import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StepOne from './StepOne'
import StepTwo from './StepTwo'

const INITIAL_DATA = {
  businessName: '',
  industry: '',
  yourName: '',
  designation: '',
  clientBusiness: '',
  clientContact: '',
  projectTitle: '',
  projectScope: '',
  budget: '',
  timeline: '',
  tone: '',
}

function isStep1Complete(d) {
  return (
    d.businessName.trim() &&
    d.industry &&
    d.yourName.trim() &&
    d.designation.trim() &&
    d.clientBusiness.trim() &&
    d.clientContact.trim()
  )
}

function isStep2Complete(d) {
  return d.projectTitle.trim() && d.projectScope.trim() && d.budget && d.timeline && d.tone
}

export default function MultiStepForm({ onGenerate }) {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState('forward')
  const [formData, setFormData] = useState(INITIAL_DATA)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }))

  const goNext = () => {
    setDirection('forward')
    setStep(2)
  }

  const goBack = () => {
    setDirection('backward')
    setStep(1)
  }

  const handleGenerate = async () => {
    if (!isStep2Complete(formData)) return
    setIsGenerating(true)
    try {
      await onGenerate(formData)
    } finally {
      setIsGenerating(false)
    }
  }

  const canProceedStep1 = isStep1Complete(formData)
  const canGenerate = isStep2Complete(formData)

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3">
            AI Proposal Generator
          </span>
          <h1 className="text-3xl font-bold text-white">Create Your Proposal</h1>
          <p className="text-gray-500 text-sm mt-2">
            Fill in the details and let AI craft a professional proposal in seconds.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative bg-[#111111] border border-white/[0.07] rounded-2xl p-8 shadow-[0_0_60px_rgba(59,130,246,0.07)]"
        >
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Step {step} of 2
              </p>
              <p className="text-sm font-semibold text-white mt-0.5">
                {step === 1 ? 'About You & Your Client' : 'Project Details'}
              </p>
            </div>
            <div className="flex gap-2">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    s <= step ? 'bg-blue-500 w-8' : 'bg-white/10 w-4'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.05] mb-6" />

          {/* Form steps */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {step === 1 ? (
                <StepOne
                  key="step1"
                  data={formData}
                  onChange={handleChange}
                  direction={direction}
                />
              ) : (
                <StepTwo
                  key="step2"
                  data={formData}
                  onChange={handleChange}
                  direction={direction}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className={`mt-8 flex gap-3 ${step === 2 ? 'flex-row' : ''}`}>
            {step === 2 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={goBack}
                disabled={isGenerating}
                className="px-5 py-3.5 rounded-xl border border-white/10 text-gray-400 text-sm font-medium hover:border-white/20 hover:text-white transition-all duration-200 cursor-pointer disabled:opacity-40"
              >
                ← Back
              </motion.button>
            )}

            {step === 1 ? (
              <motion.button
                onClick={goNext}
                disabled={!canProceedStep1}
                whileHover={canProceedStep1 ? { scale: 1.02 } : {}}
                whileTap={canProceedStep1 ? { scale: 0.98 } : {}}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 ${
                  canProceedStep1
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_32px_rgba(99,102,241,0.5)] cursor-pointer'
                    : 'bg-white/5 text-gray-600 cursor-not-allowed'
                }`}
              >
                Continue to Project Details →
              </motion.button>
            ) : (
              <motion.button
                onClick={handleGenerate}
                disabled={!canGenerate || isGenerating}
                whileHover={canGenerate && !isGenerating ? { scale: 1.02 } : {}}
                whileTap={canGenerate && !isGenerating ? { scale: 0.98 } : {}}
                className={`flex-1 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 ${
                  canGenerate && !isGenerating
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_32px_rgba(99,102,241,0.5)] cursor-pointer'
                    : 'bg-white/5 text-gray-600 cursor-not-allowed'
                }`}
              >
                {isGenerating ? (
                  <>
                    <Spinner />
                    Crafting your proposal…
                  </>
                ) : (
                  '✦ Generate Proposal'
                )}
              </motion.button>
            )}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-gray-600 mt-6"
        >
          Powered by Claude AI · Tech Dynamics
        </motion.p>
      </div>
    </div>
  )
}

function Spinner() {
  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
      className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
    />
  )
}
