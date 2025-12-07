'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  X, 
  MapPin, 
  Star, 
  MessageCircle, 
  Users, 
  Filter,
  ChevronLeft,
  ChevronRight,
  Send,
  Clock,
  Trophy,
  Zap
} from 'lucide-react'

interface Player {
  id: number
  name: string
  avatar: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro'
  location: string
  distance: number
  rating: number
  playStyle: string[]
  availability: string[]
  bio: string
  matchesPlayed: number
  winRate: number
}

const mockPlayers: Player[] = [
  {
    id: 1,
    name: 'Alex Chen',
    avatar: '🧑‍🦱',
    level: 'Advanced',
    location: 'Downtown Sports Center',
    distance: 2.5,
    rating: 4.8,
    playStyle: ['Singles', 'Aggressive'],
    availability: ['Weekday Evenings', 'Weekend Mornings'],
    bio: 'Looking for competitive doubles partners! Love intense rallies and improving together.',
    matchesPlayed: 234,
    winRate: 68
  },
  {
    id: 2,
    name: 'Sarah Kim',
    avatar: '👩',
    level: 'Intermediate',
    location: 'East Side Courts',
    distance: 3.8,
    rating: 4.5,
    playStyle: ['Doubles', 'Strategic'],
    availability: ['Weekend Afternoons'],
    bio: 'Casual player looking for fun games. All skill levels welcome!',
    matchesPlayed: 89,
    winRate: 52
  },
  {
    id: 3,
    name: 'Mike Johnson',
    avatar: '👨',
    level: 'Pro',
    location: 'City Badminton Club',
    distance: 5.2,
    rating: 4.9,
    playStyle: ['Singles', 'Doubles', 'Coaching'],
    availability: ['Flexible'],
    bio: 'Former state champion. Happy to help players improve their game!',
    matchesPlayed: 512,
    winRate: 82
  },
  {
    id: 4,
    name: 'Emma Wilson',
    avatar: '👩‍🦰',
    level: 'Beginner',
    location: 'Community Recreation Center',
    distance: 1.2,
    rating: 4.2,
    playStyle: ['Doubles', 'Social'],
    availability: ['Weekday Mornings', 'Weekend Afternoons'],
    bio: 'Just started playing! Looking for patient partners to learn with.',
    matchesPlayed: 23,
    winRate: 35
  },
  {
    id: 5,
    name: 'David Park',
    avatar: '🧔',
    level: 'Intermediate',
    location: 'University Sports Hall',
    distance: 4.0,
    rating: 4.6,
    playStyle: ['Mixed Doubles', 'Defensive'],
    availability: ['Weekend Mornings', 'Weekday Evenings'],
    bio: 'Mixed doubles enthusiast. Let\'s have some great games!',
    matchesPlayed: 156,
    winRate: 58
  },
]

const levelColors = {
  'Beginner': 'bg-green-500/20 text-green-300',
  'Intermediate': 'bg-blue-500/20 text-blue-300',
  'Advanced': 'bg-purple-500/20 text-purple-300',
  'Pro': 'bg-shuttle-500/20 text-shuttle-300',
}

export default function PartnerFinder() {
  const [players] = useState<Player[]>(mockPlayers)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [likedPlayers, setLikedPlayers] = useState<Player[]>([])
  const [matches, setMatches] = useState<Player[]>([])
  const [selectedChat, setSelectedChat] = useState<Player | null>(null)
  const [filterLevel, setFilterLevel] = useState<string>('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredPlayers = players.filter(p => {
    if (filterLevel === 'all') return true
    return p.level === filterLevel
  })

  const currentPlayer = filteredPlayers[currentIndex]

  const handleLike = () => {
    if (currentPlayer) {
      setLikedPlayers([...likedPlayers, currentPlayer])
      // Simulate a match (30% chance)
      if (Math.random() > 0.7) {
        setMatches([...matches, currentPlayer])
      }
    }
    nextPlayer()
  }

  const handlePass = () => {
    nextPlayer()
  }

  const nextPlayer = () => {
    if (currentIndex < filteredPlayers.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setCurrentIndex(0) // Loop back
    }
  }

  const prevPlayer = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Find Your <span className="text-gradient">Partner</span>
      </motion.h2>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Card Area */}
        <div className="lg:col-span-2">
          {/* Filter Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mb-4"
          >
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <div className="text-sm text-white/50">
              {currentIndex + 1} of {filteredPlayers.length} players
            </div>
          </motion.div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-4 overflow-hidden"
              >
                <div className="glass rounded-xl p-4">
                  <label className="text-sm text-white/60 mb-2 block">Skill Level</label>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'Beginner', 'Intermediate', 'Advanced', 'Pro'].map(level => (
                      <button
                        key={level}
                        onClick={() => {
                          setFilterLevel(level)
                          setCurrentIndex(0)
                        }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          filterLevel === level 
                            ? 'bg-shuttle-500 text-black' 
                            : 'bg-white/10 hover:bg-white/20'
                        }`}
                      >
                        {level === 'all' ? 'All Levels' : level}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Player Card */}
          {currentPlayer ? (
            <motion.div
              key={currentPlayer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-3xl overflow-hidden"
            >
              {/* Header */}
              <div className="relative h-40 bg-gradient-to-br from-shuttle-500/30 to-court-500/30 flex items-center justify-center">
                <div className="text-8xl">{currentPlayer.avatar}</div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${levelColors[currentPlayer.level]}`}>
                    {currentPlayer.level}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold">{currentPlayer.name}</h3>
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <MapPin className="w-4 h-4" />
                      {currentPlayer.location} • {currentPlayer.distance} km away
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-shuttle-500/20 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-shuttle-400 fill-shuttle-400" />
                    <span className="font-bold">{currentPlayer.rating}</span>
                  </div>
                </div>

                <p className="text-white/70 mb-4">{currentPlayer.bio}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <Trophy className="w-5 h-5 mx-auto mb-1 text-shuttle-400" />
                    <div className="font-bold">{currentPlayer.matchesPlayed}</div>
                    <div className="text-xs text-white/50">Matches</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <Zap className="w-5 h-5 mx-auto mb-1 text-court-400" />
                    <div className="font-bold">{currentPlayer.winRate}%</div>
                    <div className="text-xs text-white/50">Win Rate</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 mx-auto mb-1 text-feather-400" />
                    <div className="font-bold">{currentPlayer.availability.length}</div>
                    <div className="text-xs text-white/50">Time Slots</div>
                  </div>
                </div>

                {/* Play Style Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {currentPlayer.playStyle.map(style => (
                    <span key={style} className="px-3 py-1 bg-white/10 rounded-full text-sm">
                      {style}
                    </span>
                  ))}
                </div>

                {/* Availability */}
                <div className="mb-6">
                  <div className="text-sm text-white/50 mb-2">Available:</div>
                  <div className="flex flex-wrap gap-2">
                    {currentPlayer.availability.map(time => (
                      <span key={time} className="px-3 py-1 bg-court-500/20 text-court-300 rounded-full text-sm">
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={prevPlayer}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handlePass}
                    className="w-16 h-16 rounded-full bg-net-500/20 hover:bg-net-500/30 border-2 border-net-400 flex items-center justify-center transition-colors"
                  >
                    <X className="w-8 h-8 text-net-400" />
                  </button>
                  <button
                    onClick={handleLike}
                    className="w-16 h-16 rounded-full bg-court-500/20 hover:bg-court-500/30 border-2 border-court-400 flex items-center justify-center transition-colors"
                  >
                    <Heart className="w-8 h-8 text-court-400" />
                  </button>
                  <button
                    onClick={nextPlayer}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass rounded-3xl p-12 text-center">
              <Users className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-white/50">No players found with current filters</p>
            </div>
          )}
        </div>

        {/* Matches Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-court-400" />
            Your Matches
          </h3>

          {matches.length > 0 ? (
            <div className="space-y-3">
              {matches.map(player => (
                <motion.button
                  key={player.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedChat(player)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    selectedChat?.id === player.id 
                      ? 'bg-court-500/20 border border-court-400/30' 
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="text-3xl">{player.avatar}</div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{player.name}</div>
                    <div className="text-xs text-white/50">{player.level}</div>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-court-400" />
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 mx-auto mb-3 text-white/10" />
              <p className="text-white/40 text-sm">No matches yet</p>
              <p className="text-white/30 text-xs mt-1">Like players to get matches!</p>
            </div>
          )}

          {/* Liked Count */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/50">Players Liked</span>
              <span className="font-bold">{likedPlayers.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-white/50">Match Rate</span>
              <span className="font-bold text-court-400">
                {likedPlayers.length > 0 
                  ? ((matches.length / likedPlayers.length) * 100).toFixed(0) 
                  : 0}%
              </span>
            </div>
          </div>

          {/* Quick Chat */}
          {selectedChat && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-4 border-t border-white/10"
            >
              <div className="text-sm text-white/50 mb-2">
                Message {selectedChat.name}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Say hi..."
                  className="input-field text-sm"
                />
                <button className="btn-primary px-4">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

