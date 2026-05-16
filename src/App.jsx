import { useState, useRef, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from './context/AuthContext'
import AuthPage from './pages/AuthPage'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MultiStepForm from './components/MultiStepForm'
import LoadingScreen from './components/LoadingScreen'
import ProposalPreview from './components/ProposalPreview'
import Toast from './components/Toast'
import Dashboard from './pages/Dashboard'
import { generateProposal } from './utils/generateProposal'
import { saveProposal } from './utils/saveProposal'

// appView: 'home' | 'form' | 'loading' | 'proposal' | 'error' | 'dashboard'

export default function App() {
  const { user, loading: authLoading } = useAuth()
  const [appView, setAppView] = useState('home')
  const [proposal, setProposal] = useState('')
  const [formData, setFormData] = useState(null)
  const [error, setError] = useState('')
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })
  const [backTo, setBackTo] = useState('home')
  const proposalRef = useRef(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ visible: true, message, type })
  }, [])

  const hideToast = useCallback(() => {
    setToast((t) => ({ ...t, visible: false }))
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [appView])

  const handleStart = () => setAppView('form')
  const handleDashboard = () => setAppView('dashboard')

  const handleViewSaved = (row) => {
    setProposal(row.proposal_content)
    setFormData(row.form_data)
    setBackTo('dashboard')
    setAppView('proposal')
  }

  const handleGenerate = async (data) => {
    setFormData(data)
    setAppView('loading')
    setError('')
    try {
      const text = await generateProposal(data)
      setProposal(text)
      setBackTo('home')
      setAppView('proposal')

      // Save to Supabase in the background — non-blocking
      saveProposal({ userId: user.id, formData: data, proposalContent: text })
        .then(() => showToast('Saved to your account'))
        .catch(() => showToast('Proposal generated but could not be saved', 'error'))
    } catch (err) {
      console.error(err)
      setError(err?.message || 'Something went wrong. Please check your API key and try again.')
      setAppView('error')
    }
  }

  const handleReset = () => {
    setAppView(backTo === 'dashboard' ? 'dashboard' : 'home')
    setProposal('')
    setFormData(null)
    setError('')
    setBackTo('home')
  }

  // Waiting for Supabase session check
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
          className="w-8 h-8 border-2 border-white/10 border-t-blue-500 rounded-full"
        />
      </div>
    )
  }

  // Not logged in — show auth page
  if (!user) return <AuthPage />

  // Logged in — show main app
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Navbar onDashboard={handleDashboard} currentView={appView} />

      {/* Offset content below fixed navbar */}
      <div className="pt-14">
        <AnimatePresence mode="wait">

          {appView === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HeroSection onStart={handleStart} />
            </motion.div>
          )}

          {appView === 'form' && (
            <MultiStepForm key="form" onGenerate={handleGenerate} />
          )}

          {appView === 'loading' && (
            <LoadingScreen key="loading" />
          )}

          {appView === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4"
            >
              <div className="text-center max-w-md">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-2xl mx-auto mb-5">
                  ⚠
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Generation Failed</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">{error}</p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm font-medium hover:text-white hover:border-white/20 transition-all cursor-pointer"
                  >
                    ← Go Home
                  </button>
                  <button
                    onClick={() => setAppView('form')}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {appView === 'proposal' && (
            <ProposalPreview
              key="proposal"
              proposal={proposal}
              formData={formData}
              onReset={handleReset}
              proposalRef={proposalRef}
              backLabel={backTo === 'dashboard' ? 'Back to Dashboard' : 'New Proposal'}
            />
          )}

          {appView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Dashboard
                onView={handleViewSaved}
                onNewProposal={handleStart}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onHide={hideToast}
      />
    </div>
  )
}
