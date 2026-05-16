import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ onDashboard, currentView }) {
  const { user, signOut } = useAuth()

  const initial = user?.email?.[0]?.toUpperCase() ?? '?'
  const emailDisplay = user?.email?.length > 26
    ? user.email.slice(0, 24) + '…'
    : user?.email

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-4 sm:px-6 border-b border-white/[0.06] bg-[#0D0D0D]/80 backdrop-blur-md"
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div className="w-7 h-7 shrink-0 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.4)]">
          <span className="text-white text-xs font-bold">✦</span>
        </div>
        <span className="text-white font-semibold text-sm tracking-tight hidden sm:block truncate">
          Tech Dynamics
        </span>
      </div>

      {/* Nav actions */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {/* My Proposals */}
        <button
          onClick={onDashboard}
          className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
            currentView === 'dashboard'
              ? 'bg-white/10 text-white'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <span className="hidden sm:inline">My </span>Proposals
        </button>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10 mx-0.5 sm:mx-1" />

        {/* Desktop: email | Mobile: avatar */}
        <span className="text-gray-500 text-xs hidden sm:block max-w-[140px] truncate">
          {emailDisplay}
        </span>
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600/40 to-violet-600/40 border border-white/10 flex items-center justify-center text-white text-xs font-semibold sm:hidden shrink-0">
          {initial}
        </div>

        {/* Sign out */}
        <button
          onClick={signOut}
          title="Sign out"
          className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer"
        >
          {/* Icon on mobile, text on desktop */}
          <span className="hidden sm:inline">Sign Out</span>
          <span className="sm:hidden text-sm leading-none">⎋</span>
        </button>
      </div>
    </motion.nav>
  )
}
