'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Zap, Shield, Footprints, Brain, Target, ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'

interface PlayerStats {
  name: string
  club: string
  position: string
  speed: number
  power: number
  defense: number
  footwork: number
  accuracy: number
  stamina: number
}

const cardTiers = [
  { id: 'bronze', name: 'Bronze', gradient: 'from-amber-700 via-amber-900 to-amber-800', minRating: 0 },
  { id: 'silver', name: 'Silver', gradient: 'from-slate-400 via-slate-600 to-slate-500', minRating: 60 },
  { id: 'gold', name: 'Gold', gradient: 'from-yellow-400 via-yellow-600 to-yellow-500', minRating: 75 },
  { id: 'diamond', name: 'Diamond', gradient: 'from-cyan-300 via-blue-500 to-cyan-400', minRating: 85 },
  { id: 'legendary', name: 'Legendary', gradient: 'from-purple-400 via-pink-500 to-purple-500', minRating: 95 },
]

export default function PlayerProfile({ params }: { params: { id: string } }) {
  const [stats, setStats] = useState<PlayerStats | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    try {
      const decoded = atob(params.id)
      const parsed = JSON.parse(decoded)
      setStats(parsed)
    } catch (e) {
      setError(true)
    }
  }, [params.id])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏸</div>
          <h1 className="text-2xl font-display font-bold mb-2">Player Not Found</h1>
          <p className="text-white/60 mb-6">This player card link is invalid or expired.</p>
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-2xl">Loading...</div>
      </div>
    )
  }

  const overallRating = Math.round(
    (stats.speed + stats.power + stats.defense + stats.footwork + stats.accuracy + stats.stamina) / 6
  )

  const currentTier = [...cardTiers].reverse().find(tier => overallRating >= tier.minRating) || cardTiers[0]

  const statItems = [
    { key: 'speed', label: 'SPD', icon: Zap, color: 'bg-yellow-400' },
    { key: 'power', label: 'PWR', icon: Star, color: 'bg-red-400' },
    { key: 'defense', label: 'DEF', icon: Shield, color: 'bg-blue-400' },
    { key: 'footwork', label: 'FTW', icon: Footprints, color: 'bg-green-400' },
    { key: 'accuracy', label: 'ACC', icon: Target, color: 'bg-purple-400' },
    { key: 'stamina', label: 'STA', icon: Brain, color: 'bg-orange-400' },
  ]

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0f14] via-[#0d1a24] to-[#0a1a14]">
        <div className="absolute inset-0 bg-court-lines opacity-30" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-shuttle-500/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-court-500/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 px-6 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to ShuttleHub
          </Link>
        </div>

        {/* Card Display */}
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            {/* Card */}
            <div 
              className={`relative w-[320px] h-[450px] rounded-3xl overflow-hidden bg-gradient-to-br ${currentTier.gradient} p-1 flex-shrink-0`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative h-full bg-gradient-to-br from-black/30 to-black/60 rounded-[22px] p-6 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-center">
                    <div className="text-6xl font-display font-black text-white drop-shadow-lg">
                      {overallRating}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-white/70">{stats.position}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold uppercase tracking-widest text-white/80">{currentTier.name}</div>
                    <div className="flex gap-1 mt-1 justify-end">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < Math.ceil(overallRating / 20) ? 'text-white fill-white' : 'text-white/30'}`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center mb-4">
                  <div className="w-40 h-40 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center">
                    <div className="text-6xl">🏸</div>
                  </div>
                </div>

                <div className="text-center mb-4">
                  <h3 className="text-2xl font-display font-bold uppercase tracking-wide text-white truncate">
                    {stats.name}
                  </h3>
                  <p className="text-sm text-white/60 uppercase tracking-widest">{stats.club}</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {statItems.map(({ key, label }) => (
                    <div key={key} className="text-center bg-black/30 rounded-lg py-2">
                      <div className="text-lg font-display font-bold text-white">
                        {stats[key as keyof PlayerStats]}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-white/50">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Breakdown */}
            <div className="flex-1 w-full">
              <h1 className="text-3xl font-display font-bold mb-2">{stats.name}</h1>
              <p className="text-white/60 mb-6">{stats.club} • {stats.position}</p>

              <div className="space-y-4">
                {statItems.map(({ key, label, icon: Icon, color }) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded ${color} flex items-center justify-center`}>
                          <Icon className="w-4 h-4 text-black" />
                        </div>
                        <span className="font-medium">{label}</span>
                      </div>
                      <span className="text-xl font-display font-bold">{stats[key as keyof PlayerStats]}</span>
                    </div>
                    <div className="stat-bar">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${stats[key as keyof PlayerStats]}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`stat-fill ${color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <Link href="/" className="btn-primary flex items-center gap-2">
                  Create Your Own Card
                </Link>
                <button 
                  onClick={() => navigator.share?.({ url: window.location.href, title: `${stats.name}'s Player Card` })}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}

