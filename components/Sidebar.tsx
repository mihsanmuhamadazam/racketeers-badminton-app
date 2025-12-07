'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  User,
  Target,
  Users,
  Calculator,
  Trophy,
  Zap,
  MousePointer2,
  Heart,
  Home as HomeIcon,
  Sparkles,
  BarChart3,
  Settings,
  X,
  ChevronDown,
  Gamepad2,
  MapPin,
  History,
  Award,
  Bell,
  HelpCircle,
  Briefcase,
  Activity
} from 'lucide-react'

interface NavSection {
  title: string
  items: NavItem[]
}

interface NavItem {
  id: string
  name: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  badge?: string | number
  isNew?: boolean
}

const navigationSections: NavSection[] = [
  {
    title: 'Main',
    items: [
      { id: '/', name: 'Dashboard', icon: HomeIcon, description: 'Overview and stats' },
      { id: '/analytics', name: 'Analytics', icon: BarChart3, description: 'Performance insights' },
      { id: '/history', name: 'History', icon: History, description: 'Past sessions' },
    ]
  },
  {
    title: 'Play',
    items: [
      { id: '/mixer', name: 'Match Mixer', icon: Users, description: 'Fair rotation system' },
      { id: '/score', name: 'Score Board', icon: Trophy, description: 'Track match points' },
      { id: '/bill', name: 'Bill Split', icon: Calculator, description: 'Split costs easily' },
    ]
  },
  {
    title: 'Profile',
    items: [
      { id: '/card', name: 'Player Card', icon: User, description: 'Your FIFA-style card' },
      { id: '/bag', name: 'My Bag', icon: Briefcase, description: 'Your equipment inventory', isNew: true },
      { id: '/racket', name: 'Racket Setup', icon: Target, description: 'Sweet spot visualizer' },
    ]
  },
  {
    title: 'Training',
    items: [
      { id: '/smash', name: 'Smash Meter', icon: Zap, description: 'Calculate smash speed' },
      { id: '/reaction', name: 'Reaction Test', icon: MousePointer2, description: 'Test your reflexes' },
      { id: '/body', name: 'Body Tracker', icon: Activity, description: 'Injury & recovery', isNew: true },
    ]
  },
  {
    title: 'Social',
    items: [
      { id: '/partner', name: 'Find Partner', icon: Heart, description: 'Connect with players', badge: 3 },
    ]
  },
]

const bottomNavItems: NavItem[] = [
  { id: '/settings', name: 'Settings', icon: Settings, description: 'App preferences' },
]

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(['Main', 'Play', 'Profile', 'Training', 'Social'])
  const [notifications, setNotifications] = useState(2)

  const toggleSection = (title: string) => {
    setExpandedSections(prev => 
      prev.includes(title) 
        ? prev.filter(s => s !== title)
        : [...prev, title]
    )
  }

  return (
    <>
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : -288 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed left-0 top-0 h-full w-72 glass-dark border-r border-white/10 z-50 lg:translate-x-0 flex flex-col"
      >
        {/* Sidebar Header */}
        <div className="p-5 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-shuttle-400 to-court-500 flex items-center justify-center shadow-lg shadow-shuttle-500/30"
              >
                <Sparkles className="w-6 h-6 text-black" />
              </motion.div>
              <div>
                <h1 className="text-lg font-display font-bold group-hover:text-shuttle-300 transition-colors">Racketeers</h1>
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Badminton Companion</p>
              </div>
            </Link>
            <button 
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Stats Bar */}
          <div className="mt-4 flex gap-2">
            <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40">Matches</div>
              <div className="font-display font-bold text-shuttle-400">42</div>
            </div>
            <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40">Win Rate</div>
              <div className="font-display font-bold text-court-400">68%</div>
            </div>
            <div className="flex-1 bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40">Rank</div>
              <div className="font-display font-bold text-feather-400">#12</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2 custom-scrollbar">
          {navigationSections.map((section) => (
            <div key={section.title} className="mb-2">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-white/40 uppercase tracking-wider hover:text-white/60 transition-colors"
              >
                <span>{section.title}</span>
                <motion.div
                  animate={{ rotate: expandedSections.includes(section.title) ? 0 : -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-3 h-3" />
                </motion.div>
              </button>

              {/* Section Items */}
              <AnimatePresence>
                {expandedSections.includes(section.title) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-1">
                      {section.items.map((item) => (
                        <NavLink
                          key={item.id}
                          item={item}
                          isActive={pathname === item.id}
                          onClick={() => setIsOpen(false)}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-white/10 flex-shrink-0 space-y-2">
          {/* Notification Button */}
          <button className="w-full flex items-center justify-between px-3 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-feather-500/20 flex items-center justify-center">
                <Bell className="w-4 h-4 text-feather-400" />
              </div>
              <span className="font-medium text-sm">Notifications</span>
            </div>
            {notifications > 0 && (
              <span className="w-5 h-5 rounded-full bg-net-500 text-black text-xs font-bold flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>

          {/* Settings */}
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.id}
              item={item}
              isActive={pathname === item.id}
              onClick={() => setIsOpen(false)}
            />
          ))}

          {/* Help Link */}
          <button className="w-full flex items-center gap-3 px-3 py-2 text-white/40 hover:text-white/60 transition-colors text-sm">
            <HelpCircle className="w-4 h-4" />
            <span>Help & Support</span>
          </button>
        </div>
      </motion.div>
    </>
  )
}

// NavLink Component
function NavLink({ item, isActive, onClick }: { item: NavItem, isActive: boolean, onClick: () => void }) {
  return (
    <Link
      href={item.id}
      onClick={onClick}
      className={`relative flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 group ${
        isActive
          ? 'bg-shuttle-500/20 text-shuttle-300 border border-shuttle-500/30'
          : 'text-white/70 hover:text-white hover:bg-white/5'
      }`}
    >
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 w-1 h-6 bg-shuttle-400 rounded-r-full"
          transition={{ type: "spring", duration: 0.5 }}
        />
      )}

      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
        isActive ? 'bg-shuttle-500/30' : 'bg-white/5 group-hover:bg-white/10'
      }`}>
        <item.icon className={`w-4 h-4 ${isActive ? 'text-shuttle-300' : ''}`} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">{item.name}</span>
          {item.isNew && (
            <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-court-500 text-black rounded">
              New
            </span>
          )}
        </div>
        <div className="text-[11px] text-white/40 truncate">{item.description}</div>
      </div>

      {item.badge && (
        <span className="w-5 h-5 rounded-full bg-court-500/20 text-court-300 text-xs font-bold flex items-center justify-center">
          {item.badge}
        </span>
      )}
    </Link>
  )
}
