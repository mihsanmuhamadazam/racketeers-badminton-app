'use client'

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Calendar, Zap, Activity } from 'lucide-react'

export default function AnalyticsPage() {
  const stats = [
    { label: 'Total Matches', value: '42', change: '+12%', trend: 'up' },
    { label: 'Win Rate', value: '68%', change: '+5%', trend: 'up' },
    { label: 'Avg Smash Speed', value: '280 km/h', change: '+15 km/h', trend: 'up' },
    { label: 'Hours Played', value: '124', change: '+8h', trend: 'up' },
  ]

  const matches = [
    { id: 1, date: 'Today', opponent: 'Alex Chen', result: 'Win', score: '21-18, 21-19' },
    { id: 2, date: 'Yesterday', opponent: 'Sarah Kim', result: 'Loss', score: '19-21, 15-21' },
    { id: 3, date: 'Oct 24', opponent: 'Mike Johnson', result: 'Win', score: '21-15, 21-12' },
    { id: 4, date: 'Oct 22', opponent: 'David Park', result: 'Win', score: '22-20, 21-17' },
  ]

  return (
    <div className="space-y-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-display font-bold"
      >
        Analytics
      </motion.h1>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Activity className="w-5 h-5 text-shuttle-400" />
              </div>
              <div className={`px-2 py-1 rounded text-xs font-bold ${
                stat.trend === 'up' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
              }`}>
                {stat.change}
              </div>
            </div>
            <div className="text-3xl font-display font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-white/50">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Chart Placeholder */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-court-400" />
              Performance History
            </h2>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm outline-none">
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
          </div>
          
          {/* Mock Chart */}
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 78, 52, 68, 74, 55, 82, 70, 85, 90].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div 
                  className="w-full bg-gradient-to-t from-shuttle-500/20 to-shuttle-400 rounded-t-sm transition-all duration-300 hover:opacity-80"
                  style={{ height: `${h}%` }}
                />
                <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs whitespace-nowrap z-10">
                  Match {i + 1}: {h} pts
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-white/40">
            <span>Oct 1</span>
            <span>Oct 15</span>
            <span>Oct 30</span>
          </div>
        </motion.div>

        {/* Recent Matches */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-feather-400" />
            Recent Matches
          </h2>
          <div className="space-y-4">
            {matches.map((match, i) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div>
                  <div className="font-bold text-sm">{match.opponent}</div>
                  <div className="text-xs text-white/50">{match.date}</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${
                    match.result === 'Win' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {match.result}
                  </div>
                  <div className="text-xs text-white/50">{match.score}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-white/60 hover:text-white transition-colors">
            View All History
          </button>
        </motion.div>
      </div>

      {/* Skills Radar Placeholder */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display font-bold flex items-center gap-2">
            <Zap className="w-5 h-5 text-shuttle-400" />
            Skill Analysis
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Smash Power</span>
                <span className="text-shuttle-400 font-bold">85/100</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-shuttle-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Defense</span>
                <span className="text-court-400 font-bold">72/100</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[72%] bg-court-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Speed</span>
                <span className="text-feather-400 font-bold">90/100</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[90%] bg-feather-400 rounded-full" />
              </div>
            </div>
          </div>
          <div className="md:col-span-2 bg-white/5 rounded-xl p-4 flex items-center justify-center text-white/40">
            [Detailed Skill Radar Chart Would Go Here]
          </div>
        </div>
      </motion.div>
    </div>
  )
}
