'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Target,
  Trophy,
  Zap,
  Users,
  Calculator,
  MousePointer2,
  Heart,
  BarChart3,
  Clock,
  TrendingUp,
  Flame,
  Calendar,
  ArrowRight,
  Sparkles,
  Award,
  Gamepad2,
  MapPin,
  Bell,
  Star,
  Shield,
  Footprints
} from 'lucide-react'
import Link from 'next/link'

// Quick action cards data
const quickActions = [
  { href: '/racket', icon: Target, label: 'Racket Viz', description: 'Visualize sweet spot', color: 'court', gradient: 'from-court-400 to-court-600' },
  { href: '/mixer', icon: Users, label: 'Match Mixer', description: 'Fair rotation system', color: 'feather', gradient: 'from-feather-400 to-feather-600' },
  { href: '/score', icon: Trophy, label: 'Score Board', description: 'Track live matches', color: 'net', gradient: 'from-net-400 to-net-600' },
]

const features = [
  { href: '/bill', icon: Calculator, label: 'Bill Splitter', color: 'shuttle' },
  { href: '/smash', icon: Zap, label: 'Smash Meter', color: 'court' },
  { href: '/reaction', icon: MousePointer2, label: 'Reaction Test', color: 'feather' },
  { href: '/partner', icon: Heart, label: 'Find Partner', color: 'net' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics', color: 'energy' },
]

// Mock recent activity
const recentActivity = [
  { id: 1, type: 'match', title: 'Won doubles match', subtitle: 'vs Team Phoenix • 21-18, 21-15', time: '2h ago', icon: Trophy },
  { id: 2, type: 'partner', title: 'New match with Alex Chen', subtitle: 'Advanced level player', time: '5h ago', icon: Heart },
  { id: 3, type: 'achievement', title: 'Earned "Speed Demon" badge', subtitle: '350+ km/h smash recorded', time: '1d ago', icon: Award },
]

// Mock tournaments data
const upcomingTournaments = [
  {
    id: 1,
    name: 'City Open Doubles',
    date: 'Dec 15, 2024',
    time: '9:00 AM',
    location: 'City Sports Center',
    registeredPlayers: ['Alex Chen', 'Sarah Kim', 'Mike Johnson', 'David Park', 'Emma Wilson', 'You'],
    spotsLeft: 2,
    totalSpots: 8,
    isRegistered: true
  },
  {
    id: 2,
    name: 'Weekend Warriors Cup',
    date: 'Dec 22, 2024',
    time: '2:00 PM',
    location: 'East Side Courts',
    registeredPlayers: ['James Lee', 'Lisa Wong', 'Tom Brown'],
    spotsLeft: 5,
    totalSpots: 8,
    isRegistered: false
  },
]

// Mock player stats for hexagon card
const playerStats = {
  name: 'Player',
  overall: 78,
  speed: 82,
  power: 75,
  defense: 70,
  footwork: 85,
  accuracy: 78,
  stamina: 72,
}

// Hexagon Player Card Component
function HexagonPlayerCard({ stats }: { stats: typeof playerStats }) {
  const attributes = [
    { key: 'speed', label: 'SPD', value: stats.speed, color: '#f4c014', icon: Zap },
    { key: 'power', label: 'PWR', value: stats.power, color: '#e15f4d', icon: Star },
    { key: 'defense', label: 'DEF', value: stats.defense, color: '#1088e9', icon: Shield },
    { key: 'footwork', label: 'FTW', value: stats.footwork, color: '#18ae6f', icon: Footprints },
    { key: 'accuracy', label: 'ACC', value: stats.accuracy, color: '#a855f7', icon: Target },
    { key: 'stamina', label: 'STA', value: stats.stamina, color: '#f97316', icon: Flame },
  ]

  // Calculate hexagon points for radar chart
  const centerX = 100
  const centerY = 100
  const maxRadius = 70

  const getHexPoint = (index: number, value: number) => {
    const angle = (Math.PI / 3) * index - Math.PI / 2
    const radius = (value / 100) * maxRadius
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    }
  }

  const statsPoints = attributes.map((attr, i) => getHexPoint(i, attr.value))
  const statsPath = statsPoints.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ') + ' Z'

  const hexagonPath = Array.from({ length: 6 }, (_, i) => {
    const p = getHexPoint(i, 100)
    return i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
  }).join(' ') + ' Z'

  return (
    <Link href="/card">
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="relative glass rounded-2xl p-6 cursor-pointer group overflow-hidden"
      >
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-shuttle-500/10 via-transparent to-court-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative flex items-center gap-6">
          {/* Hexagon Radar Chart */}
          <div className="relative w-[200px] h-[200px] flex-shrink-0">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Background hexagon grid */}
              {[20, 40, 60, 80, 100].map((percent) => (
                <path
                  key={percent}
                  d={Array.from({ length: 6 }, (_, i) => {
                    const p = getHexPoint(i, percent)
                    return i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
                  }).join(' ') + ' Z'}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
              ))}
              
              {/* Axis lines */}
              {attributes.map((_, i) => {
                const p = getHexPoint(i, 100)
                return (
                  <line
                    key={i}
                    x1={centerX}
                    y1={centerY}
                    x2={p.x}
                    y2={p.y}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1"
                  />
                )
              })}

              {/* Stats filled area */}
              <motion.path
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                d={statsPath}
                fill="url(#statsGradient)"
                stroke="url(#statsStroke)"
                strokeWidth="2"
                className="drop-shadow-lg"
              />

              {/* Gradient definitions */}
              <defs>
                <linearGradient id="statsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f4c014" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#18ae6f" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#1088e9" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="statsStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f4c014" />
                  <stop offset="50%" stopColor="#18ae6f" />
                  <stop offset="100%" stopColor="#1088e9" />
                </linearGradient>
              </defs>

              {/* Attribute points */}
              {statsPoints.map((point, i) => (
                <motion.circle
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill={attributes[i].color}
                  className="drop-shadow-md"
                />
              ))}

              {/* Attribute labels */}
              {attributes.map((attr, i) => {
                const labelPoint = getHexPoint(i, 120)
                return (
                  <g key={attr.key}>
                    <text
                      x={labelPoint.x}
                      y={labelPoint.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[10px] font-bold fill-white/60"
                    >
                      {attr.label}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Center overall rating */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl font-display font-black text-gradient">{stats.overall}</div>
                <div className="text-[10px] text-white/50 uppercase tracking-wider">Overall</div>
              </motion.div>
            </div>
          </div>

          {/* Player Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-shuttle-400 to-court-500 flex items-center justify-center">
                <span className="text-xl">🏸</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">{stats.name}</h3>
                <p className="text-xs text-white/50">All-Rounder</p>
              </div>
            </div>

            {/* Stats bars */}
            <div className="space-y-2 mt-4">
              {attributes.slice(0, 4).map((attr) => (
                <div key={attr.key} className="flex items-center gap-2">
                  <span className="text-[10px] text-white/50 w-8">{attr.label}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${attr.value}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: attr.color }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold w-6">{attr.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-shuttle-400">
              <span>Edit your card</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

// Tournament Card Component
function TournamentCard({ tournament }: { tournament: typeof upcomingTournaments[0] }) {
  const daysUntil = Math.ceil((new Date(tournament.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`p-4 rounded-xl border ${
        tournament.isRegistered 
          ? 'bg-court-500/10 border-court-500/30' 
          : 'bg-white/5 border-white/10'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold">{tournament.name}</h4>
          <div className="flex items-center gap-2 text-xs text-white/50 mt-1">
            <Calendar className="w-3 h-3" />
            <span>{tournament.date} • {tournament.time}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50 mt-0.5">
            <MapPin className="w-3 h-3" />
            <span>{tournament.location}</span>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-sm font-bold ${daysUntil <= 7 ? 'text-net-400' : 'text-white/60'}`}>
            {daysUntil <= 0 ? 'Today!' : `${daysUntil}d`}
          </div>
          <div className="text-[10px] text-white/40">away</div>
        </div>
      </div>

      {/* Players registered */}
      <div className="mb-3">
        <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1.5">Registered Players</div>
        <div className="flex flex-wrap gap-1">
          {tournament.registeredPlayers.slice(0, 4).map((player) => (
            <span
              key={player}
              className={`px-2 py-0.5 rounded text-[10px] ${
                player === 'You' 
                  ? 'bg-shuttle-500/20 text-shuttle-300' 
                  : 'bg-white/10 text-white/60'
              }`}
            >
              {player}
            </span>
          ))}
          {tournament.registeredPlayers.length > 4 && (
            <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-white/40">
              +{tournament.registeredPlayers.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Spots */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-full bg-white/10 rounded-full h-1.5 w-24">
            <div
              className="h-full bg-court-400 rounded-full"
              style={{ width: `${((tournament.totalSpots - tournament.spotsLeft) / tournament.totalSpots) * 100}%` }}
            />
          </div>
          <span className="text-xs text-white/50">{tournament.spotsLeft} spots left</span>
        </div>
        {tournament.isRegistered ? (
          <span className="text-xs text-court-400 font-medium">✓ Registered</span>
        ) : (
          <button className="text-xs text-shuttle-400 hover:text-shuttle-300 font-medium">
            Register →
          </button>
        )}
      </div>
    </motion.div>
  )
}

// Stats cards data
const statsCards = [
  { label: 'Matches Played', value: 42, icon: Trophy, color: 'shuttle', change: '+8 this month' },
  { label: 'Win Rate', value: '68%', icon: TrendingUp, color: 'court', change: '+5% vs last month' },
  { label: 'Best Smash', value: '312', unit: 'km/h', icon: Zap, color: 'feather', change: 'Personal best!' },
  { label: 'Reaction Time', value: '198', unit: 'ms', icon: MousePointer2, color: 'net', change: 'Top 10%' },
]

// Animated number counter
function AnimatedCounter({ value, duration = 2000 }: { value: number | string, duration?: number }) {
  const [count, setCount] = useState(0)
  const numericValue = typeof value === 'string' ? parseInt(value) || 0 : value

  useEffect(() => {
    let start = 0
    const end = numericValue
    if (end === 0) return
    const incrementTime = Math.max(duration / end, 10)
    
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= end) clearInterval(timer)
    }, incrementTime)

    return () => clearInterval(timer)
  }, [numericValue, duration])

  if (typeof value === 'string' && value.includes('%')) {
    return <>{count}%</>
  }
  return <>{count}</>
}

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const greeting = currentTime.getHours() < 12 ? 'Good morning' : currentTime.getHours() < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-8">
      {/* Hero Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d1a24] via-[#0a1a14]/80 to-[#1a0d14]/60 border border-white/10"
      >
        {/* Animated background gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-shuttle-500/20 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              x: [0, -50, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-court-500/20 rounded-full blur-[100px]" 
          />
          <div className="absolute inset-0 bg-court-lines opacity-10" />
        </div>

        <div className="relative z-10 p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 text-white/60 text-sm mb-3"
              >
                <Sparkles className="w-4 h-4 text-shuttle-400" />
                {greeting}, Player!
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-display font-black mb-4"
              >
                <span className="text-gradient">Welcome to</span>
                <br />
                <span className="text-white">Racketeers</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-white/60 max-w-xl"
              >
                Your ultimate badminton companion. Track your game, connect with players, and level up your skills.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center md:items-end gap-4"
            >
              <div className="flex items-center gap-3 glass rounded-2xl p-4">
                <div className="text-5xl">🏸</div>
                <div className="text-left">
                  <div className="text-xs text-white/50 uppercase tracking-wider">Current Streak</div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-400" />
                    <span className="text-2xl font-display font-bold">7 Days</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass rounded-2xl p-5 hover:bg-white/5 transition-all group cursor-default"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
              </div>
              <div className="text-xs text-white/40 text-right max-w-[80px]">{stat.change}</div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-display font-bold">
                <AnimatedCounter value={stat.value} />
              </span>
              {stat.unit && <span className="text-white/50 text-sm">{stat.unit}</span>}
            </div>
            <div className="text-sm text-white/50 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Player Card + Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hexagon Player Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-shuttle-400" />
              Your Player Card
            </h2>
            <HexagonPlayerCard stats={playerStats} />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-shuttle-400" />
              Quick Actions
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {quickActions.map((action, i) => (
                <Link key={action.href} href={action.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i + 0.3 }}
                    whileHover={{ y: -4 }}
                    className="group relative glass rounded-2xl p-5 cursor-pointer border border-transparent hover:border-white/20 transition-all overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative text-center">
                      <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg shadow-${action.color}-500/20 group-hover:scale-110 transition-transform mb-3`}>
                        <action.icon className="w-7 h-7 text-black" />
                      </div>
                      <h3 className="font-bold text-sm mb-1 group-hover:text-white transition-colors">{action.label}</h3>
                      <p className="text-xs text-white/50">{action.description}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* More Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-white/50" />
              More Features
            </h3>
            <div className="flex flex-wrap gap-2">
              {features.map((feature, i) => (
                <Link key={feature.href} href={feature.href}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * i + 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-${feature.color}-500/20 rounded-xl border border-transparent hover:border-${feature.color}-500/30 transition-all cursor-pointer`}
                  >
                    <feature.icon className={`w-4 h-4 text-${feature.color}-400`} />
                    <span className="text-sm font-medium">{feature.label}</span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Tournaments + Activity */}
        <div className="space-y-6">
          {/* Upcoming Tournaments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-bold flex items-center gap-2">
                <Bell className="w-5 h-5 text-net-400" />
                Upcoming Tournaments
              </h2>
            </div>

            <div className="space-y-4">
              {upcomingTournaments.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-feather-400" />
                Recent Activity
              </h2>
              <Link href="/history" className="text-xs text-white/40 hover:text-white transition-colors">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              <AnimatePresence>
                {recentActivity.map((activity, i) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i + 0.4 }}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'match' ? 'bg-shuttle-500/20' :
                      activity.type === 'partner' ? 'bg-court-500/20' :
                      'bg-purple-500/20'
                    }`}>
                      <activity.icon className={`w-4 h-4 ${
                        activity.type === 'match' ? 'text-shuttle-400' :
                        activity.type === 'partner' ? 'text-court-400' :
                        'text-purple-400'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm group-hover:text-white transition-colors truncate">{activity.title}</p>
                      <p className="text-xs text-white/40 truncate">{activity.subtitle}</p>
                    </div>
                    <span className="text-[10px] text-white/30 flex-shrink-0">{activity.time}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-2xl p-6 text-center border border-shuttle-500/20 bg-gradient-to-r from-shuttle-500/5 via-transparent to-court-500/5"
      >
        <h3 className="text-xl font-display font-bold mb-2">Ready for your next game?</h3>
        <p className="text-white/50 mb-4">Start a session, find partners, or practice your skills!</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/mixer" className="btn-primary">
            Start Session
          </Link>
          <Link href="/partner" className="btn-secondary">
            Find Partners
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
