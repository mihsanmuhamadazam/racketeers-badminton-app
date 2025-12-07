'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Zap, ArrowUp, User, Info, TrendingUp } from 'lucide-react'

const proSmashSpeeds = [
  { name: 'Tan Boon Heong', speed: 493, year: 2013 },
  { name: 'Mads Pieler Kolding', speed: 426, year: 2017 },
  { name: 'Lee Chong Wei', speed: 408, year: 2015 },
  { name: 'Fu Haifeng', speed: 332, year: 2005 },
  { name: 'Viktor Axelsen', speed: 371, year: 2020 },
]

export default function SmashCalculator() {
  const [height, setHeight] = useState(175) // cm
  const [jumpHeight, setJumpHeight] = useState(40) // cm
  const [armLength, setArmLength] = useState(70) // cm
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')

  // Convert between units
  const cmToInches = (cm: number) => cm / 2.54
  const inchesToCm = (inches: number) => inches * 2.54

  const displayHeight = unit === 'metric' ? height : cmToInches(height)
  const displayJump = unit === 'metric' ? jumpHeight : cmToInches(jumpHeight)
  const displayArm = unit === 'metric' ? armLength : cmToInches(armLength)

  // Calculate theoretical smash speed
  // This is a simplified physics-based calculation
  // Real smash speed depends on technique, racket speed, string tension, etc.
  const theoreticalSpeed = useMemo(() => {
    // Contact point height (standing height + jump + arm reach + racket ~68cm)
    const contactHeightM = (height + jumpHeight + armLength + 68) / 100
    
    // Gravitational potential energy at contact point
    // Using simplified biomechanics model
    // Speed factors: height advantage, jump power, arm leverage
    
    // Base speed from gravity acceleration over swing arc
    const swingArcM = 1.2 // Average swing arc in meters
    const gravityBoost = Math.sqrt(2 * 9.81 * swingArcM) * 3.6 // m/s to km/h
    
    // Height advantage factor (taller = higher contact point = more potential energy)
    const heightFactor = 1 + ((height - 170) * 0.005)
    
    // Jump contribution (more jump = more power transfer)
    const jumpFactor = 1 + (jumpHeight * 0.008)
    
    // Arm reach factor
    const armFactor = 1 + ((armLength - 65) * 0.003)
    
    // Base professional speed is around 300 km/h for average physique
    const baseSpeed = 280
    
    // Calculate final theoretical max speed
    const speed = baseSpeed * heightFactor * jumpFactor * armFactor
    
    return Math.min(500, Math.round(speed)) // Cap at realistic max
  }, [height, jumpHeight, armLength])

  // Compare to pro players
  const closestPro = useMemo(() => {
    return proSmashSpeeds.reduce((closest, pro) => {
      return Math.abs(pro.speed - theoreticalSpeed) < Math.abs(closest.speed - theoreticalSpeed)
        ? pro
        : closest
    })
  }, [theoreticalSpeed])

  // Speed ranking
  const speedRank = useMemo(() => {
    if (theoreticalSpeed >= 400) return { tier: 'Elite', color: 'text-purple-400', bg: 'from-purple-500/20' }
    if (theoreticalSpeed >= 350) return { tier: 'Professional', color: 'text-shuttle-400', bg: 'from-shuttle-500/20' }
    if (theoreticalSpeed >= 300) return { tier: 'Advanced', color: 'text-court-400', bg: 'from-court-500/20' }
    if (theoreticalSpeed >= 250) return { tier: 'Intermediate', color: 'text-feather-400', bg: 'from-feather-500/20' }
    return { tier: 'Developing', color: 'text-white/60', bg: 'from-white/10' }
  }, [theoreticalSpeed])

  return (
    <div className="max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Smash <span className="text-gradient">Speed Calculator</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold">Your Measurements</h3>
            <div className="flex gap-1 bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setUnit('metric')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  unit === 'metric' ? 'bg-shuttle-500 text-black' : 'text-white/60'
                }`}
              >
                cm
              </button>
              <button
                onClick={() => setUnit('imperial')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  unit === 'imperial' ? 'bg-shuttle-500 text-black' : 'text-white/60'
                }`}
              >
                in
              </button>
            </div>
          </div>

          {/* Height */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-white/60">
                <User className="w-4 h-4" />
                Standing Height
              </label>
              <span className="text-xl font-display font-bold">
                {displayHeight.toFixed(unit === 'imperial' ? 1 : 0)} {unit === 'metric' ? 'cm' : 'in'}
              </span>
            </div>
            <input
              type="range"
              min={unit === 'metric' ? 150 : 59}
              max={unit === 'metric' ? 210 : 83}
              value={displayHeight}
              onChange={(e) => setHeight(unit === 'metric' ? parseInt(e.target.value) : inchesToCm(parseFloat(e.target.value)))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-white/40 mt-1">
              <span>{unit === 'metric' ? '150 cm' : '59 in'}</span>
              <span>{unit === 'metric' ? '210 cm' : '83 in'}</span>
            </div>
          </div>

          {/* Jump Height */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-white/60">
                <ArrowUp className="w-4 h-4" />
                Jump Height
              </label>
              <span className="text-xl font-display font-bold">
                {displayJump.toFixed(unit === 'imperial' ? 1 : 0)} {unit === 'metric' ? 'cm' : 'in'}
              </span>
            </div>
            <input
              type="range"
              min={unit === 'metric' ? 10 : 4}
              max={unit === 'metric' ? 80 : 31}
              value={displayJump}
              onChange={(e) => setJumpHeight(unit === 'metric' ? parseInt(e.target.value) : inchesToCm(parseFloat(e.target.value)))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-white/40 mt-1">
              <span>{unit === 'metric' ? '10 cm' : '4 in'}</span>
              <span>{unit === 'metric' ? '80 cm' : '31 in'}</span>
            </div>
          </div>

          {/* Arm Length */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-white/60">
                <TrendingUp className="w-4 h-4" />
                Arm Length (shoulder to wrist)
              </label>
              <span className="text-xl font-display font-bold">
                {displayArm.toFixed(unit === 'imperial' ? 1 : 0)} {unit === 'metric' ? 'cm' : 'in'}
              </span>
            </div>
            <input
              type="range"
              min={unit === 'metric' ? 50 : 20}
              max={unit === 'metric' ? 90 : 35}
              value={displayArm}
              onChange={(e) => setArmLength(unit === 'metric' ? parseInt(e.target.value) : inchesToCm(parseFloat(e.target.value)))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-white/40 mt-1">
              <span>{unit === 'metric' ? '50 cm' : '20 in'}</span>
              <span>{unit === 'metric' ? '90 cm' : '35 in'}</span>
            </div>
          </div>

          {/* Info */}
          <div className="bg-feather-500/10 border border-feather-400/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-feather-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white/60">
                This calculates theoretical maximum smash speed based on physical attributes. 
                Actual speed depends heavily on technique, timing, and racket quality.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Main Result */}
          <div className={`glass rounded-2xl p-8 text-center bg-gradient-to-br ${speedRank.bg} to-transparent`}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-6 h-6 text-shuttle-400" />
              <span className="text-white/60 uppercase tracking-wider text-sm">Theoretical Max Speed</span>
            </div>
            <motion.div
              key={theoreticalSpeed}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl md:text-8xl font-display font-black text-shuttle-300 mb-2"
            >
              {theoreticalSpeed}
            </motion.div>
            <div className="text-2xl text-white/60">km/h</div>
            <div className={`mt-4 inline-block px-4 py-2 rounded-full ${speedRank.color} bg-white/5`}>
              {speedRank.tier} Level
            </div>
          </div>

          {/* Pro Comparison */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-display font-bold mb-4">Closest Pro Comparison</h3>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
              <div className="w-14 h-14 rounded-full bg-shuttle-500/20 flex items-center justify-center text-2xl">
                🏆
              </div>
              <div>
                <div className="font-bold text-lg">{closestPro.name}</div>
                <div className="text-white/60 text-sm">
                  Record: {closestPro.speed} km/h ({closestPro.year})
                </div>
              </div>
            </div>
          </div>

          {/* Speed Leaderboard */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-display font-bold mb-4">World Record Holders</h3>
            <div className="space-y-2">
              {proSmashSpeeds.slice(0, 5).map((pro, index) => (
                <div key={pro.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === 0 ? 'bg-shuttle-400 text-black' :
                    index === 1 ? 'bg-slate-400 text-black' :
                    index === 2 ? 'bg-amber-700 text-white' :
                    'bg-white/10'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{pro.name}</div>
                  </div>
                  <div className="font-mono font-bold text-shuttle-300">{pro.speed} km/h</div>
                </div>
              ))}
            </div>
            
            {/* Your ranking */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 p-2 bg-court-500/20 rounded-lg">
                <div className="w-6 h-6 rounded-full bg-court-400 flex items-center justify-center text-xs font-bold text-black">
                  You
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Your Potential</div>
                </div>
                <div className="font-mono font-bold text-court-300">{theoreticalSpeed} km/h</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

