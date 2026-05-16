import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../lib/supabase'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function SkeletonCard() {
  return (
    <div className="bg-[#111111] border border-white/[0.07] rounded-2xl p-5 animate-pulse">
      <div className="h-3 w-3/4 bg-white/10 rounded mb-3" />
      <div className="h-3 w-1/2 bg-white/5 rounded mb-6" />
      <div className="border-t border-white/[0.05] pt-4 flex items-center justify-between">
        <div className="h-3 w-24 bg-white/5 rounded" />
        <div className="flex gap-2">
          <div className="h-7 w-14 bg-white/5 rounded-lg" />
          <div className="h-7 w-7 bg-white/5 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

function ProposalCard({ proposal, onView, onDelete, isDeleting, confirmId, setConfirmId }) {
  const confirming = confirmId === proposal.id

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="group bg-[#111111] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/[0.14] hover:shadow-[0_0_24px_rgba(59,130,246,0.06)] transition-all duration-300"
    >
      {/* Accent bar */}
      <div className="h-0.5 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-5">
        <AnimatePresence mode="wait">
          {confirming ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-3"
            >
              <p className="text-sm text-white font-medium">Delete this proposal?</p>
              <p className="text-xs text-gray-500">This cannot be undone.</p>
              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => setConfirmId(null)}
                  className="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 text-xs font-medium hover:text-white hover:border-white/20 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => onDelete(proposal.id)}
                  disabled={isDeleting}
                  className="flex-1 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-xs font-medium hover:bg-red-500/20 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isDeleting ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* Card header */}
              <button
                onClick={() => onView(proposal)}
                className="text-left w-full group/title mb-4 block"
              >
                <p className="text-white font-semibold text-sm leading-snug group-hover/title:text-blue-300 transition-colors line-clamp-2">
                  {proposal.project_title}
                </p>
                <p className="text-gray-500 text-xs mt-1.5">{proposal.client_name}</p>
              </button>

              {/* Card footer */}
              <div className="border-t border-white/[0.05] pt-4 flex items-center justify-between">
                <span className="text-gray-600 text-xs">{formatDate(proposal.created_at)}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onView(proposal)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 text-xs font-medium hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                  >
                    View
                  </button>
                  <button
                    onClick={() => setConfirmId(proposal.id)}
                    className="w-7 h-7 rounded-lg bg-white/5 text-gray-500 text-sm flex items-center justify-center hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Dashboard({ onView, onNewProposal }) {
  const [proposals, setProposals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirmId, setConfirmId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const gridRef = useRef(null)

  useEffect(() => {
    fetchProposals()
  }, [])

  // Dismiss confirm on Escape key or click outside the grid
  useEffect(() => {
    if (!confirmId) return
    const onKey = (e) => { if (e.key === 'Escape') setConfirmId(null) }
    const onClick = (e) => {
      if (gridRef.current && !gridRef.current.contains(e.target)) setConfirmId(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [confirmId])

  const fetchProposals = async () => {
    setLoading(true)
    setError('')
    try {
      const { data, error } = await supabase
        .from('proposals')
        .select('id, client_name, project_title, proposal_content, form_data, created_at')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProposals(data || [])
    } catch {
      setError('Failed to load proposals. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    setDeletingId(id)
    try {
      const { error } = await supabase.from('proposals').delete().eq('id', id)
      if (error) throw error
      setProposals((prev) => prev.filter((p) => p.id !== id))
      setConfirmId(null)
    } catch {
      setError('Failed to delete. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#0D0D0D] px-4 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-1">
              Your Account
            </p>
            <h1 className="text-2xl font-bold text-white">My Proposals</h1>
            {!loading && (
              <p className="text-gray-500 text-sm mt-1">
                {proposals.length === 0
                  ? 'No proposals yet'
                  : `${proposals.length} proposal${proposals.length === 1 ? '' : 's'} saved`}
              </p>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewProposal}
            className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_28px_rgba(99,102,241,0.45)] transition-all duration-200 cursor-pointer"
          >
            + New Proposal
          </motion.button>
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm flex items-center justify-between"
          >
            <span>⚠ {error}</span>
            <button
              onClick={fetchProposals}
              className="text-xs underline underline-offset-2 cursor-pointer hover:text-red-200"
            >
              Retry
            </button>
          </motion.div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && proposals.length === 0 && !error && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-2xl mb-5">
              ◈
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">No proposals yet</h3>
            <p className="text-gray-500 text-sm max-w-xs mb-6">
              Create your first AI-powered proposal and it will appear here.
            </p>
            <button
              onClick={onNewProposal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
            >
              Create Your First Proposal →
            </button>
          </motion.div>
        )}

        {/* Proposal grid */}
        {!loading && proposals.length > 0 && (
          <motion.div
            ref={gridRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence>
              {proposals.map((p) => (
                <ProposalCard
                  key={p.id}
                  proposal={p}
                  onView={onView}
                  onDelete={handleDelete}
                  isDeleting={deletingId === p.id}
                  confirmId={confirmId}
                  setConfirmId={setConfirmId}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}
