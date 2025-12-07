'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shuffle, Play, RotateCcw, Users, Clock, Trophy, Check, X, Plus, Minus } from 'lucide-react'

interface Player {
  id: number
  name: string
  gamesPlayed: number
  courtTime: number // in minutes
  isPlaying: boolean
  partners: number[] // track who they've played with
}

interface Match {
  id: number
  round: number
  team1: [Player, Player]
  team2: [Player, Player]
  completed: boolean
  winner?: 1 | 2
  startTime?: number
  duration?: number // in minutes
}

interface Tournament {
  id: string
  name: string
  players: Player[]
  matches: Match[]
  currentRound: number
  completedRounds: number
  totalRounds: number
  courtTimePerMatch: number // minutes
}

// Generate round-robin pairings for n players
const generateRoundRobinPairs = (players: Player[]): [Player, Player][] => {
  const n = players.length
  const pairs: [Player, Player][] = []

  if (n < 4) return []

  // For even number of players
  if (n % 2 === 0) {
    for (let i = 0; i < n / 2; i++) {
      pairs.push([players[i], players[n - 1 - i]])
    }
  } else {
    // For odd number, add a bye (rotate through players)
    const playingPlayers = players.slice(0, n - 1)
    for (let i = 0; i < playingPlayers.length / 2; i++) {
      pairs.push([playingPlayers[i], playingPlayers[playingPlayers.length - 1 - i]])
    }
  }

  return pairs
}

// Rotate players for next round (round-robin algorithm)
const rotatePlayers = (players: Player[]): Player[] => {
  if (players.length < 4) return players

  const rotated = [...players]
  const first = rotated.shift()!
  rotated.splice(rotated.length - 1, 0, first)
  return rotated
}

// Find best pairing that maximizes new partnerships
const findBestPairing = (availablePlayers: Player[]): [Player, Player][] => {
  if (availablePlayers.length < 4) return []

  const pairs: [Player, Player][] = []
  const usedPlayers = new Set<number>()

  // Sort by least games played first
  const sortedPlayers = [...availablePlayers].sort((a, b) => a.gamesPlayed - b.gamesPlayed)

  for (let i = 0; i < sortedPlayers.length && usedPlayers.size < 4; i++) {
    const player1 = sortedPlayers[i]
    if (usedPlayers.has(player1.id)) continue

    // Find best partner (least played together, then least games)
    let bestPartner = null
    let bestScore = -1

    for (let j = 0; j < sortedPlayers.length; j++) {
      const player2 = sortedPlayers[j]
      if (usedPlayers.has(player2.id) || player1.id === player2.id) continue

      // Score based on new partnership and equal games played
      const playedTogether = player1.partners.includes(player2.id)
      const gamesDiff = Math.abs(player1.gamesPlayed - player2.gamesPlayed)
      const score = (playedTogether ? 0 : 10) - gamesDiff

      if (score > bestScore) {
        bestScore = score
        bestPartner = player2
      }
    }

    if (bestPartner) {
      pairs.push([player1, bestPartner])
      usedPlayers.add(player1.id)
      usedPlayers.add(bestPartner.id)
    }
  }

  return pairs
}

const createInitialTournament = (): Tournament => ({
  id: Date.now().toString(),
  name: 'Social Session',
  players: [
    { id: 1, name: 'Player 1', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
    { id: 2, name: 'Player 2', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
    { id: 3, name: 'Player 3', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
    { id: 4, name: 'Player 4', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
    { id: 5, name: 'Player 5', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
    { id: 6, name: 'Player 6', gamesPlayed: 0, courtTime: 0, isPlaying: false, partners: [] },
  ],
  matches: [],
  currentRound: 0,
  completedRounds: 0,
  totalRounds: 0,
  courtTimePerMatch: 15, // 15 minutes per match
})

export default function MatchMixer() {
  const [tournament, setTournament] = useState<Tournament>(createInitialTournament)
  const [currentMatch, setCurrentMatch] = useState<Match | null>(null)
  const [matchStartTime, setMatchStartTime] = useState<number>(0)

  const updatePlayerName = (id: number, name: string) => {
    setTournament(prev => ({
      ...prev,
      players: prev.players.map(p => p.id === id ? { ...p, name } : p)
    }))
  }

  const addPlayer = () => {
    const newId = Math.max(...tournament.players.map(p => p.id)) + 1
    const newPlayer: Player = {
      id: newId,
      name: `Player ${newId}`,
      gamesPlayed: 0,
      courtTime: 0,
      isPlaying: false,
      partners: []
    }

    setTournament(prev => ({
      ...prev,
      players: [...prev.players, newPlayer]
    }))
  }

  const removePlayer = (id: number) => {
    setTournament(prev => ({
      ...prev,
      players: prev.players.filter(p => p.id !== id)
    }))
  }

  const generateNextRound = () => {
    if (tournament.players.length < 4) return

    const availablePlayers = tournament.players.filter(p => !p.isPlaying)
    if (availablePlayers.length < 4) {
      // Reset all players if not enough available
      setTournament(prev => ({
        ...prev,
        players: prev.players.map(p => ({ ...p, isPlaying: false }))
      }))
      return
    }

    // Find best pairing for this round
    const pairs = findBestPairing(availablePlayers)
    if (pairs.length < 2) return // Need at least 2 pairs for a match

    const newRound = tournament.currentRound + 1
    const newMatch: Match = {
      id: Date.now(),
      round: newRound,
      team1: pairs[0],
      team2: pairs[1],
      completed: false,
      startTime: Date.now()
    }

    // Mark players as playing and update partnerships
    const playingIds = new Set([
      ...newMatch.team1.map(p => p.id),
      ...newMatch.team2.map(p => p.id)
    ])

    setTournament(prev => ({
      ...prev,
      players: prev.players.map(p => {
        if (playingIds.has(p.id)) {
          const newPartners = [...p.partners]
          if (newMatch.team1.some(tp => tp.id === p.id)) {
            newMatch.team1.filter(tp => tp.id !== p.id).forEach(tp => {
              if (!newPartners.includes(tp.id)) newPartners.push(tp.id)
            })
          }
          if (newMatch.team2.some(tp => tp.id === p.id)) {
            newMatch.team2.filter(tp => tp.id !== p.id).forEach(tp => {
              if (!newPartners.includes(tp.id)) newPartners.push(tp.id)
            })
          }
          return { ...p, isPlaying: true, partners: newPartners }
        }
        return p
      }),
      matches: [...prev.matches, newMatch],
      currentRound: newRound
    }))

    setCurrentMatch(newMatch)
    setMatchStartTime(Date.now())
  }

  const completeMatch = (winner: 1 | 2 | undefined) => {
    if (!currentMatch) return

    const duration = Math.round((Date.now() - matchStartTime) / 1000 / 60) // minutes
    const courtTime = tournament.courtTimePerMatch // fallback to default

    // Update player stats
    const playingIds = new Set([
      ...currentMatch.team1.map(p => p.id),
      ...currentMatch.team2.map(p => p.id)
    ])

    setTournament(prev => ({
      ...prev,
      players: prev.players.map(p => ({
        ...p,
        gamesPlayed: playingIds.has(p.id) ? p.gamesPlayed + 1 : p.gamesPlayed,
        courtTime: playingIds.has(p.id) ? p.courtTime + courtTime : p.courtTime,
        isPlaying: false
      })),
      matches: prev.matches.map(m =>
        m.id === currentMatch.id
          ? { ...m, completed: true as const, winner, duration: courtTime }
          : m
      )
    }))

    setCurrentMatch(null)
    setMatchStartTime(0)
  }

  const resetTournament = () => {
    setTournament(createInitialTournament())
    setCurrentMatch(null)
    setMatchStartTime(0)
  }

  const waitingPlayers = tournament.players.filter(p => !p.isPlaying)
  const activePlayers = tournament.players.filter(p => p.isPlaying)

  // Calculate fairness metrics
  const totalGames = tournament.players.reduce((sum, p) => sum + p.gamesPlayed, 0)
  const avgGames = totalGames / tournament.players.length
  const maxGames = Math.max(...tournament.players.map(p => p.gamesPlayed))
  const minGames = Math.min(...tournament.players.map(p => p.gamesPlayed))
  const gamesFairness = totalGames > 0 ? (1 - (maxGames - minGames) / totalGames) * 100 : 100

  const totalTime = tournament.players.reduce((sum, p) => sum + p.courtTime, 0)
  const avgTime = totalTime / tournament.players.length
  const maxTime = Math.max(...tournament.players.map(p => p.courtTime))
  const minTime = Math.min(...tournament.players.map(p => p.courtTime))
  const timeFairness = totalTime > 0 ? (1 - (maxTime - minTime) / totalTime) * 100 : 100

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-display font-bold mb-4">
          Round-Robin <span className="text-gradient">Tournament</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Fair social badminton sessions where everyone gets equal court time and plays with every partner
        </p>
      </motion.div>

      {/* Tournament Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-shuttle-400">{tournament.players.length}</div>
          <div className="text-sm text-white/50">Total Players</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-court-400">{tournament.currentRound}</div>
          <div className="text-sm text-white/50">Current Round</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-feather-400">{gamesFairness.toFixed(0)}%</div>
          <div className="text-sm text-white/50">Games Fairness</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-net-400">{timeFairness.toFixed(0)}%</div>
          <div className="text-sm text-white/50">Time Fairness</div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Players Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-display font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-shuttle-400" />
              Players ({tournament.players.length})
            </h3>
            <div className="flex gap-2">
              <button
                onClick={addPlayer}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              {tournament.players.length > 4 && (
                <button
                  onClick={() => removePlayer(tournament.players[tournament.players.length - 1].id)}
                  className="p-2 rounded-lg bg-net-500/20 hover:bg-net-500/30 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {tournament.players.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-3 rounded-xl ${
                  player.isPlaying
                    ? 'bg-court-500/20 border border-court-400/30'
                    : 'bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    player.isPlaying ? 'bg-court-500 text-black' : 'bg-white/10'
                  }`}>
                    {player.id}
                  </div>
                  <input
                    type="text"
                    value={player.name}
                    onChange={(e) => updatePlayerName(player.id, e.target.value)}
                    className="flex-1 bg-transparent border-none focus:outline-none font-medium text-sm"
                    placeholder={`Player ${player.id}`}
                  />
                </div>
                <div className="flex justify-between text-xs text-white/50">
                  <span>Games: {player.gamesPlayed}</span>
                  <span>{player.courtTime}min</span>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={resetTournament}
            className="w-full mt-4 btn-secondary flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Tournament
          </button>
        </motion.div>

        {/* Current Match */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-display font-bold flex items-center gap-2">
              <Play className="w-5 h-5 text-court-400" />
              Current Match - Round {tournament.currentRound}
            </h3>
            <div className="text-sm text-white/50">
              {tournament.courtTimePerMatch} min per match
            </div>
          </div>

          <AnimatePresence mode="wait">
            {currentMatch ? (
              <motion.div
                key="match"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Team 1 */}
                  <div className="bg-gradient-to-br from-feather-500/20 to-feather-600/10 border border-feather-400/30 rounded-xl p-4">
                    <div className="text-xs text-feather-300 uppercase tracking-wider mb-3">Team 1</div>
                    <div className="space-y-2">
                      {currentMatch.team1.map(player => (
                        <div key={player.id} className="bg-black/20 rounded-lg p-3">
                          <div className="font-medium">{player.name}</div>
                          <div className="text-xs text-white/50">Games: {player.gamesPlayed} • {player.courtTime}min</div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => completeMatch(1)}
                      className="w-full mt-4 py-3 bg-feather-500/30 hover:bg-feather-500/50 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Trophy className="w-4 h-4" /> Team 1 Wins
                    </button>
                  </div>

                  {/* Team 2 */}
                  <div className="bg-gradient-to-br from-net-500/20 to-net-600/10 border border-net-400/30 rounded-xl p-4">
                    <div className="text-xs text-net-300 uppercase tracking-wider mb-3">Team 2</div>
                    <div className="space-y-2">
                      {currentMatch.team2.map(player => (
                        <div key={player.id} className="bg-black/20 rounded-lg p-3">
                          <div className="font-medium">{player.name}</div>
                          <div className="text-xs text-white/50">Games: {player.gamesPlayed} • {player.courtTime}min</div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => completeMatch(2)}
                      className="w-full mt-4 py-3 bg-net-500/30 hover:bg-net-500/50 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Trophy className="w-4 h-4" /> Team 2 Wins
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => completeMatch(undefined)}
                    className="flex-1 btn-secondary text-sm"
                  >
                    Skip Match
                  </button>
                  <div className="flex-1 text-center text-sm text-white/50 py-3">
                    Match in progress...
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                  <Shuffle className="w-10 h-10 text-white/20" />
                </div>
                <p className="text-white/50 mb-6">Ready for the next round</p>
                <button
                  onClick={generateNextRound}
                  disabled={tournament.players.length < 4}
                  className="btn-primary flex items-center justify-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Shuffle className="w-5 h-5" />
                  Start Next Round
                </button>
                {tournament.players.length < 4 && (
                  <p className="text-xs text-net-400 mt-2">Need at least 4 players</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Waiting Players */}
          {waitingPlayers.length > 0 && (
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="text-xs text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Clock className="w-3 h-3" />
                Waiting Players ({waitingPlayers.length})
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {waitingPlayers.map(player => (
                  <div key={player.id} className="bg-white/10 rounded-lg p-2 text-center">
                    <div className="font-medium text-sm">{player.name}</div>
                    <div className="text-xs text-white/50">{player.gamesPlayed} games</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Tournament Overview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-shuttle-400" />
            Tournament Overview
          </h3>

          <div className="space-y-4">
            {/* Match History Summary */}
            <div>
              <h4 className="text-sm font-medium text-white/70 mb-2">Completed Matches</h4>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {tournament.matches.filter(m => m.completed).slice(-5).map((match) => (
                  <div key={match.id} className="bg-white/5 rounded-lg p-2 text-xs">
                    <div className="text-white/40 mb-1">Round {match.round}</div>
                    <div className={`font-medium ${match.winner === 1 ? 'text-feather-300' : 'text-net-300'}`}>
                      {match.team1.map(p => p.name).join(' & ')} vs {match.team2.map(p => p.name).join(' & ')}
                    </div>
                    {match.winner && (
                      <div className="text-white/50">
                        {match.winner === 1 ? match.team1.map(p => p.name).join(' & ') : match.team2.map(p => p.name).join(' & ')} won
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {tournament.matches.filter(m => m.completed).length === 0 && (
                <div className="text-center py-4 text-white/40 text-sm">
                  No matches completed yet
                </div>
              )}
            </div>

            {/* Fairness Indicators */}
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-sm font-medium text-white/70 mb-3">Fairness Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Games Distribution</span>
                  <span className={gamesFairness > 80 ? 'text-green-400' : gamesFairness > 60 ? 'text-yellow-400' : 'text-red-400'}>
                    {gamesFairness.toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Court Time</span>
                  <span className={timeFairness > 80 ? 'text-green-400' : timeFairness > 60 ? 'text-yellow-400' : 'text-red-400'}>
                    {timeFairness.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

