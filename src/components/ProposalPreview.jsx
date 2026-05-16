import { forwardRef, useState } from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { exportToPDF } from '../utils/exportPDF'

const mdComponents = {
  h2: ({ children }) => (
    <h2 className="flex items-center gap-3 text-lg font-bold text-gray-900 mt-10 mb-3 pb-2.5 border-b border-gray-100">
      <span className="w-1 h-5 rounded-full bg-gradient-to-b from-blue-500 to-violet-500 shrink-0" />
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-gray-800 mt-5 mb-2">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-gray-600 leading-relaxed mb-3 text-sm">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="space-y-1.5 mb-4 ml-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-2 mb-4 ml-1 list-none counter-reset-item">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="flex gap-2.5 text-sm text-gray-600 leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
      <span>{children}</span>
    </li>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-6 rounded-lg border border-gray-200">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gray-50">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-gray-700 border-b border-gray-100 last:border-0">{children}</td>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-800">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-200 pl-4 my-4 text-gray-500 italic text-sm">
      {children}
    </blockquote>
  ),
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function formatDate() {
  return new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const ProposalDocument = forwardRef(function ProposalDocument({ proposal, formData }, ref) {
  const { businessName, industry, yourName, designation, clientBusiness, clientContact, projectTitle } = formData

  return (
    <div ref={ref} className="bg-white rounded-2xl overflow-hidden">
      {/* Document header */}
      <div className="bg-gradient-to-br from-[#0f172a] to-[#1e1b4b] px-6 sm:px-10 pt-8 sm:pt-10 pb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          {/* Logo + company */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {getInitials(businessName)}
            </div>
            <div>
              <p className="text-white font-bold text-xl leading-tight">{businessName}</p>
              <p className="text-blue-300 text-sm mt-0.5">{industry}</p>
            </div>
          </div>

          {/* Meta */}
          <div className="text-right">
            <p className="text-xs text-blue-300 uppercase tracking-wider mb-1">Business Proposal</p>
            <p className="text-white/60 text-xs">{formatDate()}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 mb-6" />

        {/* Project title + parties */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-4 leading-tight">{projectTitle}</h1>
          <div className="flex flex-wrap gap-6 sm:gap-10">
            <div>
              <p className="text-xs text-blue-300 uppercase tracking-wider mb-1">Prepared For</p>
              <p className="text-white font-medium text-sm">{clientBusiness}</p>
              <p className="text-white/50 text-xs">{clientContact}</p>
            </div>
            <div>
              <p className="text-xs text-blue-300 uppercase tracking-wider mb-1">Prepared By</p>
              <p className="text-white font-medium text-sm">{yourName}</p>
              <p className="text-white/50 text-xs">{designation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Proposal body */}
      <div className="px-6 sm:px-10 py-8">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
          {proposal}
        </ReactMarkdown>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
              {getInitials(businessName)}
            </div>
            <span className="text-xs text-gray-400">{businessName}</span>
          </div>
          <p className="text-xs text-gray-300">Confidential · {formatDate()}</p>
        </div>
      </div>
    </div>
  )
})

export default function ProposalPreview({ proposal, formData, onReset, proposalRef, backLabel = 'New Proposal' }) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState('')

  const handleDownload = async () => {
    if (isDownloading) return
    if (!proposalRef?.current) {
      setDownloadError('Could not find the proposal document. Please try refreshing.')
      return
    }
    setIsDownloading(true)
    setDownloadError('')
    try {
      await exportToPDF(proposalRef.current, formData.clientBusiness)
    } catch (err) {
      console.error('PDF export failed:', err)
      setDownloadError(err?.message || 'PDF generation failed. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <motion.div
      key="proposal"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen bg-[#0D0D0D] py-12 px-4"
    >
      <div className="max-w-3xl mx-auto">
        {/* Action bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-400">
              Proposal Ready
            </span>
            <p className="text-white font-semibold mt-0.5">
              {formData.clientBusiness}
            </p>
          </div>
          <div className="flex gap-3 sm:shrink-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onReset}
              disabled={isDownloading}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-gray-400 text-sm font-medium hover:border-white/20 hover:text-white transition-all duration-200 cursor-pointer disabled:opacity-40"
            >
              ← {backLabel}
            </motion.button>
            <motion.button
              whileHover={!isDownloading ? { scale: 1.02 } : {}}
              whileTap={!isDownloading ? { scale: 0.98 } : {}}
              onClick={handleDownload}
              disabled={isDownloading}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all duration-200 ${
                isDownloading
                  ? 'bg-white/10 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600 shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_28px_rgba(99,102,241,0.5)] cursor-pointer'
              }`}
            >
              {isDownloading ? (
                <>
                  <DownloadSpinner />
                  Generating PDF…
                </>
              ) : (
                '↓ Download PDF'
              )}
            </motion.button>
          </div>
        </div>

        {/* Download error */}
        {downloadError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
          >
            ⚠ {downloadError}
          </motion.div>
        )}

        {/* Document */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
        >
          <ProposalDocument
            ref={proposalRef}
            proposal={proposal}
            formData={formData}
          />
        </motion.div>

        <p className="text-center text-xs text-gray-600 mt-8">
          Powered by Claude AI · Tech Dynamics
        </p>
      </div>
    </motion.div>
  )
}

function DownloadSpinner() {
  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
      className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full"
    />
  )
}

export { ProposalDocument }
