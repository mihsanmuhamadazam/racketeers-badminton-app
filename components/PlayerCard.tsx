'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, Copy, Check, Star, Zap, Shield, Footprints, Brain, Target, Save, ArrowRight, User, Trophy, Palette, ChevronRight, Home } from 'lucide-react'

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

const positions = ['Singles', 'Doubles Front', 'Doubles Back', 'All-Rounder']

interface PlayerCardProps {
  onBackToDashboard?: () => void
}

export default function PlayerCard({ onBackToDashboard }: PlayerCardProps) {
  const router = useRouter()
  const [stats, setStats] = useState<PlayerStats>({
    name: 'Player Name',
    club: 'Shuttle Club',
    position: 'All-Rounder',
    speed: 75,
    power: 80,
    defense: 70,
    footwork: 85,
    accuracy: 78,
    stamina: 72,
  })
  const [copied, setCopied] = useState(false)
  const [activeStep, setActiveStep] = useState<'basic' | 'attributes' | 'preview'>('basic')
  const [saved, setSaved] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const overallRating = Math.round(
    (stats.speed + stats.power + stats.defense + stats.footwork + stats.accuracy + stats.stamina) / 6
  )

  const currentTier = [...cardTiers].reverse().find(tier => overallRating >= tier.minRating) || cardTiers[0]

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/player/${btoa(JSON.stringify(stats))}`
    : ''

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const saveCard = () => {
    localStorage.setItem('playerCard', JSON.stringify(stats))
    setSaved(true)
    // Redirect to dashboard after a short delay so user sees the success message
    setTimeout(() => {
      router.push('/')
    }, 1500)
  }

  const statItems = [
    { key: 'speed', label: 'SPD', icon: Zap, color: 'bg-yellow-400' },
    { key: 'power', label: 'PWR', icon: Star, color: 'bg-red-400' },
    { key: 'defense', label: 'DEF', icon: Shield, color: 'bg-blue-400' },
    { key: 'footwork', label: 'FTW', icon: Footprints, color: 'bg-green-400' },
    { key: 'accuracy', label: 'ACC', icon: Target, color: 'bg-purple-400' },
    { key: 'stamina', label: 'STA', icon: Brain, color: 'bg-orange-400' },
  ]

  const steps = [
    { id: 'basic', name: 'Basic Info', icon: User, description: 'Player details' },
    { id: 'attributes', name: 'Attributes', icon: Trophy, description: 'Skill ratings' },
    { id: 'preview', name: 'Preview', icon: Palette, description: 'Final card' }
  ]

  const renderStepContent = () => {
    switch (activeStep) {
      case 'basic':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <label className="text-sm text-white/60 mb-3 block font-medium">Player Name</label>
              <input
                type="text"
                value={stats.name}
                onChange={(e) => setStats({ ...stats, name: e.target.value })}
                className="input-field text-lg"
                maxLength={20}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-3 block font-medium">Club</label>
              <input
                type="text"
                value={stats.club}
                onChange={(e) => setStats({ ...stats, club: e.target.value })}
                className="input-field"
                maxLength={25}
                placeholder="Your club or team name"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-3 block font-medium">Position</label>
              <select
                value={stats.position}
                onChange={(e) => setStats({ ...stats, position: e.target.value })}
                className="input-field"
              >
                {positions.map(pos => (
                  <option key={pos} value={pos} className="bg-[#1a2633]">{pos}</option>
                ))}
              </select>
            </div>
            <div className="pt-6">
              <button
                onClick={() => setActiveStep('attributes')}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Continue to Attributes <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )

      case 'attributes':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-display font-bold mb-2">Set Your Attributes</h3>
              <p className="text-white/60">Drag the sliders to match your badminton skills</p>
            </div>

            {statItems.map(({ key, label, icon: Icon, color }) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                  <span className="text-lg font-display font-bold">{stats[key as keyof PlayerStats]}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="99"
                  value={stats[key as keyof PlayerStats] as number}
                  onChange={(e) => setStats({ ...stats, [key]: parseInt(e.target.value) })}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-white/40 mt-1">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-6">
              <button
                onClick={() => setActiveStep('basic')}
                className="btn-secondary flex-1"
              >
                ← Back
              </button>
              <button
                onClick={() => setActiveStep('preview')}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                Preview Card <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )

      case 'preview':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-display font-bold mb-2">Your Player Card</h3>
              <p className="text-white/60">Review and save your custom card</p>
            </div>

            {/* Card Preview */}
            <div className="flex justify-center mb-8">
              <div
                ref={cardRef}
                className={`relative w-[280px] h-[400px] rounded-3xl overflow-hidden bg-gradient-to-br ${currentTier.gradient} p-1 shadow-2xl`}
              >
                {/* Card shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />

                <div className="relative h-full bg-gradient-to-br from-black/30 to-black/60 rounded-[22px] p-5 flex flex-col">
                  {/* Top Section - Rating & Position */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-center">
                      <motion.div
                        key={overallRating}
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        className="text-5xl font-display font-black text-white drop-shadow-lg"
                      >
                        {overallRating}
                      </motion.div>
                      <div className="text-[10px] uppercase tracking-wider text-white/70">{stats.position}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold uppercase tracking-widest text-white/80">{currentTier.name}</div>
                      <div className="flex gap-1 mt-1 justify-end">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-2 h-2 ${i < Math.ceil(overallRating / 20) ? 'text-white fill-white' : 'text-white/30'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Player Avatar Area */}
                  <div className="flex-1 flex items-center justify-center mb-3">
                    <div className="w-32 h-32 rounded-full bg-white/10 border-3 border-white/20 flex items-center justify-center">
                      <div className="text-6xl">🏸</div>
                    </div>
                  </div>

                  {/* Name & Club */}
                  <div className="text-center mb-3">
                    <h3 className="text-2xl font-display font-bold uppercase tracking-wide text-white truncate">
                      {stats.name}
                    </h3>
                    <p className="text-xs text-white/60 uppercase tracking-widest">{stats.club}</p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-1">
                    {statItems.map(({ key, label }) => (
                      <div key={key} className="text-center bg-black/30 rounded-md py-1">
                        <div className={`text-sm font-display font-bold text-white`}>
                          {stats[key as keyof PlayerStats]}
                        </div>
                        <div className="text-[9px] uppercase tracking-wider text-white/50">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={saveCard}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {saved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                {saved ? 'Card Saved!' : 'Save Card'}
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveStep('attributes')}
                  className="btn-secondary flex-1"
                >
                  ← Back
                </button>
                <button onClick={copyLink} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  {copied ? 'Copied!' : 'Share Link'}
                </button>
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Back to Dashboard Button */}
      {onBackToDashboard && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <button
            onClick={onBackToDashboard}
            className="btn-secondary flex items-center gap-2"
          >
            ← Back to Dashboard
          </button>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Create Your <span className="text-gradient">Player Card</span>
      </motion.h2>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 sticky top-6">
            <h3 className="text-lg font-display font-bold mb-6">Card Creator</h3>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${
                    activeStep === step.id
                      ? 'bg-shuttle-500/20 text-shuttle-300 border border-shuttle-500/30'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activeStep === step.id ? 'bg-shuttle-500' : 'bg-white/10'
                  }`}>
                    <step.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{step.name}</div>
                    <div className="text-xs text-white/40">{step.description}</div>
                  </div>
                  {activeStep === step.id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>

            {/* Progress Indicator */}
            <div className="mt-8">
              <div className="flex justify-between text-xs text-white/60 mb-2">
                <span>Progress</span>
                <span>{Math.round(((steps.findIndex(s => s.id === activeStep) + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-shuttle-400 to-court-400 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((steps.findIndex(s => s.id === activeStep) + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-8"
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}