'use client'

import { motion } from 'framer-motion'
import { Bell, Moon, Shield, User, Globe, HelpCircle, LogOut, ChevronRight } from 'lucide-react'

export default function SettingsPage() {
  const sections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Information', value: 'Alex Chen' },
        { icon: Shield, label: 'Password & Security', value: '' },
        { icon: Globe, label: 'Language', value: 'English (US)' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', value: 'On' },
        { icon: Moon, label: 'Theme', value: 'Dark Mode' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', value: '' },
      ]
    }
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-display font-bold"
      >
        Settings
      </motion.h1>

      <div className="space-y-6">
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h2 className="text-sm font-bold text-white/40 uppercase tracking-wider mb-3 px-2">
              {section.title}
            </h2>
            <div className="glass rounded-2xl overflow-hidden">
              {section.items.map((item, j) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors ${
                    j !== section.items.length - 1 ? 'border-b border-white/5' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-white/70" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className="text-sm text-white/40">{item.value}</span>
                    )}
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full p-4 glass rounded-2xl flex items-center justify-center gap-2 text-red-400 hover:bg-red-500/10 transition-colors font-medium"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </motion.button>
      </div>
    </div>
  )
}
