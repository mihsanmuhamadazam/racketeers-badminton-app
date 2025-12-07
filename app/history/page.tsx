'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  History, 
  Calendar, 
  Trophy, 
  Users, 
  Clock, 
  MapPin, 
  ChevronDown,
  Filter,
  Search,
  MoreVertical,
  Star,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

interface Session {
  id: number
  date: string
  time: string
  location: string
  duration: string
  players: string[]
  matches: Match[]
  totalCost: number
}

interface Match {
  id: number
  team1: string[]
  team2: string[]
  score: [number, number][]
  winner: 1 | 2
}

const mockSessions: Session[] = [
  {
    id: 1,
    date: 'Today',
    time: '7:00 PM',
    location: 'City Sports Center',
    duration: '2h 30m',
    players: ['Alex Chen', 'Sarah Kim', 'Mike Johnson', 'You', 'David Park', 'Emma Wilson'],
    matches: [
      { id: 1, team1: ['You', 'Alex Chen'], team2: ['Sarah Kim', 'Mike Johnson'], score: [[21, 18], [21, 19]], winner: 1 },
      { id: 2, team1: ['You', 'Emma Wilson'], team2: ['David Park', 'Alex Chen'], score: [[19, 21], [21, 15], [21, 18]], winner: 1 },
    ],
    totalCost: 48
  },
  {
    id: 2,
    date: 'Yesterday',
    time: '6:30 PM',
    location: 'East Side Courts',
    duration: '2h',
    players: ['Alex Chen', 'Sarah Kim', 'Mike Johnson', 'You'],
    matches: [
      { id: 3, team1: ['You', 'Sarah Kim'], team2: ['Alex Chen', 'Mike Johnson'], score: [[15, 21], [18, 21]], winner: 2 },
      { id: 4, team1: ['You', 'Mike Johnson'], team2: ['Alex Chen', 'Sarah Kim'], score: [[21, 17], [21, 19]], winner: 1 },
    ],
    totalCost: 32
  },
  {
    id: 3,
    date: 'Oct 24, 2024',
    time: '7:30 PM',
    location: 'City Sports Center',
    duration: '3h',
    players: ['Alex Chen', 'Sarah Kim', 'Mike Johnson', 'You', 'David Park', 'Emma Wilson', 'James Lee', 'Lisa Wong'],
    matches: [
      { id: 5, team1: ['You', 'David Park'], team2: ['James Lee', 'Lisa Wong'], score: [[21, 15], [21, 12]], winner: 1 },
      { id: 6, team1: ['You', 'Emma Wilson'], team2: ['Alex Chen', 'Sarah Kim'], score: [[21, 19], [19, 21], [21, 16]], winner: 1 },
    ],
    totalCost: 60
  },
  {
    id: 4,
    date: 'Oct 22, 2024',
    time: '8:00 PM',
    location: 'University Sports Hall',
    duration: '1h 30m',
    players: ['Sarah Kim', 'Mike Johnson', 'You', 'Emma Wilson'],
    matches: [
      { id: 7, team1: ['You', 'Sarah Kim'], team2: ['Mike Johnson', 'Emma Wilson'], score: [[21, 23], [21, 18], [15, 21]], winner: 2 },
    ],
    totalCost: 24
  },
]

export default function HistoryPage() {
  const [sessions] = useState<Session[]>(mockSessions)
  const [expandedSession, setExpandedSession] = useState<number | null>(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Calculate overall stats
  const totalMatches = sessions.reduce((sum, s) => sum + s.matches.length, 0)
  const totalWins = sessions.reduce((sum, s) => 
    sum + s.matches.filter(m => {
      const isInTeam1 = m.team1.includes('You')
      return (isInTeam1 && m.winner === 1) || (!isInTeam1 && m.winner === 2)
    }).length, 0
  )
  const winRate = totalMatches > 0 ? Math.round((totalWins / totalMatches) * 100) : 0
  const totalCost = sessions.reduce((sum, s) => sum + s.totalCost, 0)

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-display font-bold flex items-center gap-3">
            <History className="w-8 h-8 text-shuttle-400" />
            Session History
          </h1>
          <p className="text-white/50 mt-1">Track all your badminton sessions and match results</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-shuttle-400 w-48"
            />
          </div>

          {/* Filter */}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="btn-secondary flex items-center gap-2 text-sm py-2"
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
            <Calendar className="w-4 h-4" />
            Sessions
          </div>
          <div className="text-3xl font-display font-bold">{sessions.length}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
            <Trophy className="w-4 h-4" />
            Matches
          </div>
          <div className="text-3xl font-display font-bold">{totalMatches}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
            <TrendingUp className="w-4 h-4" />
            Win Rate
          </div>
          <div className="text-3xl font-display font-bold text-court-400">{winRate}%</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 text-sm mb-1">
            <Star className="w-4 h-4" />
            Total Spent
          </div>
          <div className="text-3xl font-display font-bold">${totalCost}</div>
        </motion.div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {sessions.map((session, i) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass rounded-2xl overflow-hidden"
          >
            {/* Session Header */}
            <button
              onClick={() => setExpandedSession(expandedSession === session.id ? null : session.id)}
              className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-shuttle-500/20 to-court-500/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-shuttle-400" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display font-bold text-lg">{session.date}</h3>
                    <span className="px-2 py-0.5 bg-white/10 rounded text-xs text-white/60">{session.time}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/50 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {session.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {session.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {session.players.length} players
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="text-sm text-white/50">{session.matches.length} matches</div>
                  <div className="font-bold text-shuttle-400">${session.totalCost}</div>
                </div>
                <motion.div
                  animate={{ rotate: expandedSession === session.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-white/40" />
                </motion.div>
              </div>
            </button>

            {/* Expanded Content */}
            <AnimatePresence>
              {expandedSession === session.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 border-t border-white/10 pt-4">
                    {/* Players */}
                    <div className="mb-4">
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-2">Players</div>
                      <div className="flex flex-wrap gap-2">
                        {session.players.map((player) => (
                          <span
                            key={player}
                            className={`px-3 py-1 rounded-full text-sm ${
                              player === 'You'
                                ? 'bg-shuttle-500/20 text-shuttle-300 border border-shuttle-500/30'
                                : 'bg-white/5'
                            }`}
                          >
                            {player}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Matches */}
                    <div>
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-2">Match Results</div>
                      <div className="space-y-3">
                        {session.matches.map((match) => {
                          const isInTeam1 = match.team1.includes('You')
                          const yourTeamWon = (isInTeam1 && match.winner === 1) || (!isInTeam1 && match.winner === 2)

                          return (
                            <div
                              key={match.id}
                              className={`p-4 rounded-xl ${
                                yourTeamWon
                                  ? 'bg-court-500/10 border border-court-500/20'
                                  : 'bg-net-500/10 border border-net-500/20'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className={`font-medium ${match.winner === 1 ? 'text-court-300' : ''}`}>
                                    {match.team1.join(' & ')}
                                  </div>
                                  <div className="text-xs text-white/40 mt-0.5">vs</div>
                                  <div className={`font-medium ${match.winner === 2 ? 'text-court-300' : ''}`}>
                                    {match.team2.join(' & ')}
                                  </div>
                                </div>
                                <div className="flex items-center gap-4">
                                  <div className="text-right">
                                    {match.score.map((set, i) => (
                                      <div key={i} className="font-mono text-sm">
                                        <span className={match.winner === 1 ? 'text-court-300 font-bold' : ''}>{set[0]}</span>
                                        <span className="text-white/30 mx-1">-</span>
                                        <span className={match.winner === 2 ? 'text-court-300 font-bold' : ''}>{set[1]}</span>
                                      </div>
                                    ))}
                                  </div>
                                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    yourTeamWon
                                      ? 'bg-court-500/20 text-court-300'
                                      : 'bg-net-500/20 text-net-300'
                                  }`}>
                                    {yourTeamWon ? 'WIN' : 'LOSS'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="btn-secondary">
          Load More Sessions
        </button>
      </div>
    </div>
  )
}

