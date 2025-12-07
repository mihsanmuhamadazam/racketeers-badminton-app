'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Info, Zap, Target, Shield, ChevronDown } from 'lucide-react'

// Comprehensive racket database with real specifications
const racketBrands = [
  // Yonex Rackets
  { 
    name: 'Yonex Astrox 99 Pro',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'head-heavy',
    stiffness: 'extra-stiff',
    weight: '83g (4U)',
    flex: 'Extra Stiff',
    playStyle: 'Power/Attack',
    sweetSpotMod: -5,
    powerMod: 15,
    controlMod: -5,
    description: 'Ultimate power racket for aggressive smashers. Used by Kento Momota.'
  },
  { 
    name: 'Yonex Astrox 88D Pro',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'head-heavy',
    stiffness: 'stiff',
    weight: '83g (4U)',
    flex: 'Stiff',
    playStyle: 'Doubles/Attack',
    sweetSpotMod: 0,
    powerMod: 12,
    controlMod: 0,
    description: 'Designed for doubles rear court play. Enhanced steep attack angle.'
  },
  { 
    name: 'Yonex Astrox 88S Pro',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'slightly-head-heavy',
    stiffness: 'stiff',
    weight: '83g (4U)',
    flex: 'Stiff',
    playStyle: 'Doubles/Front Court',
    sweetSpotMod: 5,
    powerMod: 5,
    controlMod: 8,
    description: 'Front court doubles specialist. Quick handling and control.'
  },
  { 
    name: 'Yonex Nanoflare 800',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'head-light',
    stiffness: 'stiff',
    weight: '78g (5U)',
    flex: 'Stiff',
    playStyle: 'Speed/Control',
    sweetSpotMod: 10,
    powerMod: -5,
    controlMod: 12,
    description: 'Lightning-fast swing speed. Perfect for quick exchanges.'
  },
  { 
    name: 'Yonex Nanoflare 700',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'head-light',
    stiffness: 'medium',
    weight: '78g (5U)',
    flex: 'Medium',
    playStyle: 'All-Round/Speed',
    sweetSpotMod: 12,
    powerMod: -3,
    controlMod: 10,
    description: 'Versatile head-light racket with excellent repulsion.'
  },
  { 
    name: 'Yonex Arcsaber 11 Pro',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'even',
    stiffness: 'stiff',
    weight: '83g (4U)',
    flex: 'Stiff',
    playStyle: 'All-Round/Control',
    sweetSpotMod: 8,
    powerMod: 5,
    controlMod: 10,
    description: 'Perfect balance for all-round play. Precision and power combined.'
  },
  { 
    name: 'Yonex Duora 10',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'even',
    stiffness: 'stiff',
    weight: '88g (3U)',
    flex: 'Stiff',
    playStyle: 'Hybrid/Versatile',
    sweetSpotMod: 5,
    powerMod: 8,
    controlMod: 8,
    description: 'Dual-optimized frame for forehand power and backhand control.'
  },
  // Victor Rackets
  { 
    name: 'Victor Thruster K Falcon',
    brand: 'Victor',
    headSize: 'isometric',
    balance: 'head-heavy',
    stiffness: 'extra-stiff',
    weight: '83g (4U)',
    flex: 'Extra Stiff',
    playStyle: 'Power/Attack',
    sweetSpotMod: -3,
    powerMod: 14,
    controlMod: -3,
    description: 'Premium power racket. Falcon series for maximum smash power.'
  },
  { 
    name: 'Victor Auraspeed 90K',
    brand: 'Victor',
    headSize: 'isometric',
    balance: 'head-light',
    stiffness: 'stiff',
    weight: '78g (5U)',
    flex: 'Stiff',
    playStyle: 'Speed/Agility',
    sweetSpotMod: 10,
    powerMod: -2,
    controlMod: 10,
    description: 'Speed-focused racket with aerodynamic frame design.'
  },
  { 
    name: 'Victor DriveX 9X',
    brand: 'Victor',
    headSize: 'isometric',
    balance: 'even',
    stiffness: 'medium-stiff',
    weight: '83g (4U)',
    flex: 'Medium-Stiff',
    playStyle: 'All-Round',
    sweetSpotMod: 8,
    powerMod: 5,
    controlMod: 8,
    description: 'Balanced performance for versatile playing styles.'
  },
  // Li-Ning Rackets
  { 
    name: 'Li-Ning Axforce 100',
    brand: 'Li-Ning',
    headSize: 'isometric',
    balance: 'head-heavy',
    stiffness: 'stiff',
    weight: '88g (3U)',
    flex: 'Stiff',
    playStyle: 'Power/Singles',
    sweetSpotMod: -2,
    powerMod: 13,
    controlMod: -2,
    description: 'Professional-grade power racket with TB Nano technology.'
  },
  { 
    name: 'Li-Ning Aeronaut 9000',
    brand: 'Li-Ning',
    headSize: 'isometric',
    balance: 'slightly-head-heavy',
    stiffness: 'medium-stiff',
    weight: '83g (4U)',
    flex: 'Medium-Stiff',
    playStyle: 'Control/Defense',
    sweetSpotMod: 10,
    powerMod: 3,
    controlMod: 12,
    description: 'Aerodynamic design for excellent shuttle placement.'
  },
  { 
    name: 'Li-Ning Windstorm 72',
    brand: 'Li-Ning',
    headSize: 'isometric',
    balance: 'head-light',
    stiffness: 'flexible',
    weight: '72g (6U)',
    flex: 'Flexible',
    playStyle: 'Speed/Beginners',
    sweetSpotMod: 15,
    powerMod: -8,
    controlMod: 5,
    description: 'Ultra-lightweight racket for fast handling. Great for beginners.'
  },
  // Budget/Beginner Options
  { 
    name: 'Yonex Nanoray Light 18i',
    brand: 'Yonex',
    headSize: 'isometric',
    balance: 'head-light',
    stiffness: 'flexible',
    weight: '77g (5U)',
    flex: 'Flexible',
    playStyle: 'Beginner/Recreation',
    sweetSpotMod: 18,
    powerMod: -10,
    controlMod: 8,
    description: 'Entry-level racket with forgiving sweet spot. Perfect for learning.'
  },
]

// String types with detailed characteristics
const stringTypes = [
  { name: 'BG65', power: 60, control: 85, durability: 95, sweetSpot: 80, gauge: '0.70mm', feeling: 'Durable', description: 'Best durability, great for beginners' },
  { name: 'BG65 Ti', power: 70, control: 80, durability: 85, sweetSpot: 75, gauge: '0.70mm', feeling: 'Crisp', description: 'Titanium coating for extra power' },
  { name: 'BG80', power: 85, control: 75, durability: 65, sweetSpot: 70, gauge: '0.68mm', feeling: 'Hard', description: 'Maximum repulsion power' },
  { name: 'BG80 Power', power: 90, control: 70, durability: 60, sweetSpot: 65, gauge: '0.68mm', feeling: 'Extra Hard', description: 'Pro choice for aggressive smashes' },
  { name: 'Aerobite', power: 78, control: 88, durability: 70, sweetSpot: 82, gauge: '0.67/0.61mm', feeling: 'Spin', description: 'Hybrid string for spin and control' },
  { name: 'Aerosonic', power: 75, control: 90, durability: 50, sweetSpot: 85, gauge: '0.61mm', feeling: 'Soft', description: 'Thinnest string for ultimate feel' },
  { name: 'NBG 99', power: 80, control: 85, durability: 70, sweetSpot: 80, gauge: '0.69mm', feeling: 'Medium', description: 'Balanced all-round performance' },
  { name: 'Exbolt 65', power: 82, control: 80, durability: 75, sweetSpot: 78, gauge: '0.65mm', feeling: 'Repulsion', description: 'Quick repulsion and sharp feel' },
  { name: 'Skyarc', power: 70, control: 88, durability: 80, sweetSpot: 85, gauge: '0.69mm', feeling: 'Soft', description: 'High elasticity for easy power' },
]

export default function RacketVisualizer() {
  const [selectedRacket, setSelectedRacket] = useState(racketBrands[0])
  const [selectedString, setSelectedString] = useState(stringTypes[0])
  const [tension, setTension] = useState(25)
  const [showRacketDropdown, setShowRacketDropdown] = useState(false)
  const [brandFilter, setBrandFilter] = useState<string>('all')

  // Filter rackets by brand
  const filteredRackets = brandFilter === 'all' 
    ? racketBrands 
    : racketBrands.filter(r => r.brand === brandFilter)

  // Calculate sweet spot size based on string type, tension, and racket
  const baseSweetSpot = selectedString.sweetSpot
  const tensionModifier = (30 - tension) * 2
  const racketModifier = selectedRacket.sweetSpotMod
  const sweetSpotSize = Math.min(90, Math.max(35, baseSweetSpot + tensionModifier + racketModifier))
  
  // Calculate power and control based on tension and racket
  const basePower = selectedString.power + selectedRacket.powerMod
  const baseControl = selectedString.control + selectedRacket.controlMod
  const powerRating = Math.min(99, Math.max(30, basePower + (tension - 20) * 1.2))
  const controlRating = Math.min(99, Math.max(30, baseControl + (tension - 20) * 0.6))

  // Get balance color
  const getBalanceColor = (balance: string) => {
    switch (balance) {
      case 'head-heavy': return 'text-net-400'
      case 'head-light': return 'text-feather-400'
      case 'even': return 'text-court-400'
      default: return 'text-shuttle-400'
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Racket <span className="text-gradient">String Visualizer</span>
      </motion.h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Racket Visualization */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center justify-center"
        >
          {/* Racket Head */}
          <div className="relative">
            <svg width="300" height="360" viewBox="0 0 300 360" className="drop-shadow-2xl">
              {/* Racket Frame */}
              <ellipse
                cx="150"
                cy="140"
                rx="110"
                ry="130"
                fill="none"
                stroke="#64748b"
                strokeWidth="12"
                className="drop-shadow-lg"
              />
              
              {/* Inner frame */}
              <ellipse
                cx="150"
                cy="140"
                rx="98"
                ry="118"
                fill="none"
                stroke="#475569"
                strokeWidth="4"
              />

              {/* String Pattern - Mains (vertical) */}
              {[...Array(16)].map((_, i) => (
                <line
                  key={`main-${i}`}
                  x1={52 + i * 12.5}
                  y1={35 + Math.abs(i - 7.5) * 3}
                  x2={52 + i * 12.5}
                  y2={245 - Math.abs(i - 7.5) * 3}
                  stroke="#94a3b8"
                  strokeWidth="1"
                  opacity={0.6}
                />
              ))}

              {/* String Pattern - Crosses (horizontal) */}
              {[...Array(20)].map((_, i) => {
                const y = 30 + i * 11
                const radiusAtY = Math.sqrt(1 - Math.pow((y - 140) / 118, 2)) * 98
                return (
                  <line
                    key={`cross-${i}`}
                    x1={150 - radiusAtY + 5}
                    y1={y}
                    x2={150 + radiusAtY - 5}
                    y2={y}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    opacity={0.6}
                  />
                )
              })}

              {/* Sweet Spot */}
              <motion.ellipse
                cx="150"
                cy="130"
                rx={sweetSpotSize * 0.9}
                ry={sweetSpotSize * 1.1}
                fill="url(#sweetSpotGradient)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                key={`${selectedRacket.name}-${selectedString.name}-${tension}`}
              />

              {/* Gradient Definition */}
              <defs>
                <radialGradient id="sweetSpotGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#18ae6f" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#18ae6f" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#18ae6f" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Shaft */}
              <rect
                x="142"
                y="268"
                width="16"
                height="90"
                rx="2"
                fill="#475569"
              />
              
              {/* T-joint */}
              <rect
                x="135"
                y="260"
                width="30"
                height="15"
                rx="3"
                fill="#334155"
              />
            </svg>

            {/* Sweet Spot Label */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-[80px] left-1/2 -translate-x-1/2 text-center"
            >
              <div className="bg-court-500/20 backdrop-blur-sm px-3 py-1 rounded-full border border-court-400/30">
                <span className="text-court-300 text-sm font-medium">Sweet Spot: {sweetSpotSize.toFixed(0)}%</span>
              </div>
            </motion.div>
          </div>

          {/* Stats Display */}
          <div className="grid grid-cols-3 gap-4 mt-8 w-full max-w-md">
            <div className="glass rounded-xl p-4 text-center">
              <Zap className="w-5 h-5 mx-auto mb-2 text-shuttle-400" />
              <div className="text-3xl font-display font-bold text-shuttle-400">{powerRating.toFixed(0)}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Power</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <Target className="w-5 h-5 mx-auto mb-2 text-feather-400" />
              <div className="text-3xl font-display font-bold text-feather-400">{controlRating.toFixed(0)}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Control</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <Shield className="w-5 h-5 mx-auto mb-2 text-court-400" />
              <div className="text-3xl font-display font-bold text-court-400">{selectedString.durability}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Durability</div>
            </div>
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6 space-y-6"
        >
          <h3 className="text-xl font-display font-bold">Configure Your Setup</h3>

          {/* Brand Filter */}
          <div>
            <label className="text-sm text-white/60 mb-2 block">Filter by Brand</label>
            <div className="flex flex-wrap gap-2">
              {['all', 'Yonex', 'Victor', 'Li-Ning'].map((brand) => (
                <button
                  key={brand}
                  onClick={() => {
                    setBrandFilter(brand)
                    if (brand !== 'all' && selectedRacket.brand !== brand) {
                      const firstOfBrand = racketBrands.find(r => r.brand === brand)
                      if (firstOfBrand) setSelectedRacket(firstOfBrand)
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    brandFilter === brand
                      ? 'bg-shuttle-500 text-black'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {brand === 'all' ? 'All Brands' : brand}
                </button>
              ))}
            </div>
          </div>

          {/* Racket Selection Dropdown */}
          <div className="relative">
            <label className="text-sm text-white/60 mb-2 block">Racket Model</label>
            <button
              onClick={() => setShowRacketDropdown(!showRacketDropdown)}
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-left hover:border-white/20 transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-medium">{selectedRacket.name}</div>
                <div className="text-xs text-white/50 flex items-center gap-2 mt-1">
                  <span className={getBalanceColor(selectedRacket.balance)}>{selectedRacket.balance.replace('-', ' ')}</span>
                  <span>•</span>
                  <span>{selectedRacket.weight}</span>
                  <span>•</span>
                  <span>{selectedRacket.flex}</span>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 transition-transform ${showRacketDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showRacketDropdown && (
              <div className="absolute z-20 w-full mt-2 bg-[#1a2633] border border-white/10 rounded-xl max-h-64 overflow-y-auto shadow-xl">
                {filteredRackets.map((racket) => (
                  <button
                    key={racket.name}
                    onClick={() => {
                      setSelectedRacket(racket)
                      setShowRacketDropdown(false)
                    }}
                    className={`w-full p-3 text-left hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 ${
                      selectedRacket.name === racket.name ? 'bg-shuttle-500/20' : ''
                    }`}
                  >
                    <div className="font-medium text-sm">{racket.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">{racket.playStyle} • {racket.weight}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Racket Info */}
          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-shuttle-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-medium text-sm mb-1">{selectedRacket.name}</h4>
                <p className="text-xs text-white/60">{selectedRacket.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-0.5 bg-white/10 rounded text-[10px]">{selectedRacket.playStyle}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] ${
                    selectedRacket.balance === 'head-heavy' ? 'bg-net-500/20 text-net-300' :
                    selectedRacket.balance === 'head-light' ? 'bg-feather-500/20 text-feather-300' :
                    'bg-court-500/20 text-court-300'
                  }`}>
                    {selectedRacket.balance.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* String Selection */}
          <div>
            <label className="text-sm text-white/60 mb-2 block">String Type</label>
            <div className="grid grid-cols-3 gap-2">
              {stringTypes.map((string) => (
                <button
                  key={string.name}
                  onClick={() => setSelectedString(string)}
                  className={`p-2 rounded-xl text-center transition-all ${
                    selectedString.name === string.name
                      ? 'bg-court-500/20 border-2 border-court-400'
                      : 'bg-white/5 border-2 border-transparent hover:border-white/20'
                  }`}
                >
                  <div className="font-medium text-xs">{string.name}</div>
                  <div className="text-[10px] text-white/40">{string.gauge}</div>
                </button>
              ))}
            </div>
            {selectedString && (
              <p className="text-xs text-white/50 mt-2">{selectedString.description}</p>
            )}
          </div>

          {/* Tension Slider */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-white/60">String Tension</label>
              <span className="text-2xl font-display font-bold text-shuttle-400">{tension} lbs</span>
            </div>
            <input
              type="range"
              min="18"
              max="32"
              value={tension}
              onChange={(e) => setTension(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-white/40 mt-2">
              <span>18 lbs (Power/Beginners)</span>
              <span>32 lbs (Control/Pros)</span>
            </div>
          </div>

          {/* Current Setup Summary */}
          <div className="p-4 bg-gradient-to-r from-shuttle-500/10 to-court-500/10 rounded-xl border border-white/10">
            <h4 className="text-sm text-white/60 uppercase tracking-wider mb-3">Your Setup</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Racket:</span>
                <span className="font-medium">{selectedRacket.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">String:</span>
                <span className="font-medium">{selectedString.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Tension:</span>
                <span className="font-medium">{tension} lbs</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10">
                <span className="text-white/60">Recommended for:</span>
                <span className="font-medium text-court-400">{selectedRacket.playStyle}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
