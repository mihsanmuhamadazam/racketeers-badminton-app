'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import { Menu, User, Bell, Search, Command, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const notifications = [
    { id: 1, title: 'New match request', message: 'Alex Chen wants to play doubles', time: '2m ago', unread: true },
    { id: 2, title: 'Achievement unlocked!', message: 'You earned "Speed Demon" badge', time: '1h ago', unread: true },
    { id: 3, title: 'Session reminder', message: 'Sunday Doubles starts in 2 hours', time: '5h ago', unread: false },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f14] via-[#0d1a24] to-[#0a1a14]">
      {/* Background elements */}
      <div className="fixed inset-0 bg-court-lines opacity-20 pointer-events-none" />
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-shuttle-500/8 via-transparent to-transparent pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[1000px] h-[1000px] bg-gradient-radial from-court-500/8 via-transparent to-transparent pointer-events-none" />
      
      {/* Animated orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-feather-500/5 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-net-500/5 rounded-full blur-[180px]"
        />
      </div>

      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="lg:pl-72 transition-all duration-300">
        {/* Header */}
        <header className="sticky top-0 z-30 glass-dark border-b border-white/10">
          <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
            {/* Left side */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Search Bar */}
              <div className="hidden md:flex items-center">
                <div 
                  onClick={() => setSearchOpen(true)}
                  className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:border-white/20 transition-colors w-72"
                >
                  <Search className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/40 flex-1">Search features...</span>
                  <div className="flex items-center gap-1 text-[10px] text-white/30 bg-white/10 px-1.5 py-0.5 rounded">
                    <Command className="w-3 h-3" />
                    <span>K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Mobile search */}
              <button className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors">
                <Search className="w-5 h-5 text-white/60" />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Bell className="w-5 h-5 text-white/60" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-net-500 rounded-full" />
                </button>

                {/* Notifications Dropdown */}
                <AnimatePresence>
                  {showNotifications && (
                    <>
                      <div 
                        className="fixed inset-0 z-40"
                        onClick={() => setShowNotifications(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 top-full mt-2 w-80 glass rounded-2xl border border-white/10 overflow-hidden z-50"
                      >
                        <div className="p-4 border-b border-white/10">
                          <h3 className="font-display font-bold">Notifications</h3>
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                          {notifications.map((notif) => (
                            <div
                              key={notif.id}
                              className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${
                                notif.unread ? 'bg-white/5' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                {notif.unread && (
                                  <div className="w-2 h-2 rounded-full bg-shuttle-400 mt-2 flex-shrink-0" />
                                )}
                                <div className={notif.unread ? '' : 'ml-5'}>
                                  <p className="font-medium text-sm">{notif.title}</p>
                                  <p className="text-xs text-white/50">{notif.message}</p>
                                  <p className="text-[10px] text-white/30 mt-1">{notif.time}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="p-3 border-t border-white/10">
                          <button className="w-full text-center text-sm text-shuttle-400 hover:text-shuttle-300 transition-colors">
                            View all notifications
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Divider */}
              <div className="w-px h-6 bg-white/10 hidden sm:block" />

              {/* User Profile */}
              <Link href="/card" className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/5 transition-colors">
                <div className="hidden sm:block text-right">
                  <div className="text-sm font-bold text-white">Player</div>
                  <div className="text-[10px] text-white/40 flex items-center gap-1 justify-end">
                    <Sparkles className="w-3 h-3 text-shuttle-400" />
                    Level 12 Pro
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-shuttle-400 to-court-500 flex items-center justify-center shadow-lg shadow-shuttle-500/20">
                  <User className="w-5 h-5 text-black" />
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6 max-w-[1600px] mx-auto relative z-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="px-4 lg:px-6 py-4 border-t border-white/5 text-center text-xs text-white/30">
          <p>Racketeers — Your Ultimate Badminton Companion</p>
        </footer>
      </div>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl glass rounded-2xl border border-white/20 overflow-hidden z-50"
            >
              <div className="flex items-center gap-3 p-4 border-b border-white/10">
                <Search className="w-5 h-5 text-white/40" />
                <input
                  type="text"
                  placeholder="Search for features, players, or settings..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40"
                  autoFocus
                />
                <kbd className="px-2 py-1 text-xs bg-white/10 rounded text-white/40">ESC</kbd>
              </div>
              <div className="p-4">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Quick Links</p>
                <div className="space-y-1">
                  {[
                    { label: 'Player Card', href: '/card' },
                    { label: 'Match Mixer', href: '/mixer' },
                    { label: 'Score Board', href: '/score' },
                    { label: 'Analytics', href: '/analytics' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
