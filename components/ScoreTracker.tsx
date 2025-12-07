'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, RotateCcw, Plus, Minus, Zap, Volume2, VolumeX } from 'lucide-react'

export default function ScoreTracker() {
  const [team1Score, setTeam1Score] = useState(0)
  const [team2Score, setTeam2Score] = useState(0)
  const [team1Name, setTeam1Name] = useState('Team A')
  const [team2Name, setTeam2Name] = useState('Team B')
  const [team1Sets, setTeam1Sets] = useState(0)
  const [team2Sets, setTeam2Sets] = useState(0)
  const [serving, setServing] = useState<1 | 2>(1)
  const [gamePoint, setGamePoint] = useState<1 | 2 | null>(null)
  const [matchPoint, setMatchPoint] = useState<1 | 2 | null>(null)
  const [winner, setWinner] = useState<1 | 2 | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const maxScore = 21
  const maxSets = 2 // Best of 3
  const deucePoint = 20
  const maxDeuceScore = 30

  const playSound = (type: 'point' | 'win' | 'gamepoint') => {
    if (!soundEnabled) return
    // In a real app, you'd play actual sounds here
  }

  const checkGameStatus = (score1: number, score2: number) => {
    // Check for game point
    if (score1 >= deucePoint && score1 > score2) {
      setGamePoint(1)
      if (team1Sets === maxSets - 1) setMatchPoint(1)
    } else if (score2 >= deucePoint && score2 > score1) {
      setGamePoint(2)
      if (team2Sets === maxSets - 1) setMatchPoint(2)
    } else {
      setGamePoint(null)
      setMatchPoint(null)
    }

    // Check for game win
    const winByTwo = Math.abs(score1 - score2) >= 2
    const reachedMax = score1 >= maxScore || score2 >= maxScore
    const reachedAbsoluteMax = score1 >= maxDeuceScore || score2 >= maxDeuceScore

    if ((reachedMax && winByTwo) || reachedAbsoluteMax) {
      if (score1 > score2) {
        winSet(1)
      } else {
        winSet(2)
      }
    }
  }

  const winSet = (team: 1 | 2) => {
    playSound('win')
    if (team === 1) {
      const newSets = team1Sets + 1
      setTeam1Sets(newSets)
      if (newSets > maxSets) {
        setWinner(1)
      }
    } else {
      const newSets = team2Sets + 1
      setTeam2Sets(newSets)
      if (newSets > maxSets) {
        setWinner(2)
      }
    }
    // Reset scores for new set
    setTeam1Score(0)
    setTeam2Score(0)
    setGamePoint(null)
    setMatchPoint(null)
    // Alternate serve at start of new set
    setServing(prev => prev === 1 ? 2 : 1)
  }

  const addPoint = (team: 1 | 2) => {
    if (winner) return
    playSound('point')
    
    if (team === 1) {
      const newScore = team1Score + 1
      setTeam1Score(newScore)
      checkGameStatus(newScore, team2Score)
    } else {
      const newScore = team2Score + 1
      setTeam2Score(newScore)
      checkGameStatus(team1Score, newScore)
    }
    
    // Change serve on point scored by receiving team
    setServing(team)
  }

  const subtractPoint = (team: 1 | 2) => {
    if (team === 1 && team1Score > 0) {
      setTeam1Score(team1Score - 1)
    } else if (team === 2 && team2Score > 0) {
      setTeam2Score(team2Score - 1)
    }
    setGamePoint(null)
    setMatchPoint(null)
  }

  const resetGame = () => {
    setTeam1Score(0)
    setTeam2Score(0)
    setTeam1Sets(0)
    setTeam2Sets(0)
    setServing(1)
    setGamePoint(null)
    setMatchPoint(null)
    setWinner(null)
  }

  const ScorePanel = ({ team, score, sets, name, setName, isServing }: {
    team: 1 | 2
    score: number
    sets: number
    name: string
    setName: (name: string) => void
    isServing: boolean
  }) => {
    const isGamePoint = gamePoint === team
    const isMatchPoint = matchPoint === team
    const isWinner = winner === team

    return (
      <motion.div 
        className={`relative flex-1 p-6 rounded-3xl ${
          team === 1 
            ? 'bg-gradient-to-br from-feather-500/20 to-feather-600/10' 
            : 'bg-gradient-to-br from-net-500/20 to-net-600/10'
        } ${isWinner ? 'ring-4 ring-shuttle-400' : ''}`}
      >
        {/* Serving Indicator */}
        <AnimatePresence>
          {isServing && !winner && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute top-4 right-4"
            >
              <div className="w-8 h-8 rounded-full bg-shuttle-400 flex items-center justify-center animate-pulse">
                <span className="text-black text-xs font-bold">🏸</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game/Match Point Indicator */}
        <AnimatePresence>
          {(isGamePoint || isMatchPoint) && !winner && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                isMatchPoint 
                  ? 'bg-shuttle-400 text-black' 
                  : 'bg-court-400 text-black'
              }`}
            >
              {isMatchPoint ? '🏆 Match Point' : '⚡ Game Point'}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Winner Badge */}
        <AnimatePresence>
          {isWinner && (
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute top-4 left-1/2 -translate-x-1/2"
            >
              <div className="flex items-center gap-2 px-4 py-2 bg-shuttle-400 text-black rounded-full font-bold">
                <Trophy className="w-5 h-5" />
                WINNER!
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Team Name */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full text-center text-lg font-display font-bold bg-transparent border-none focus:outline-none mb-4 mt-8"
          placeholder={`Team ${team}`}
        />

        {/* Sets */}
        <div className="flex justify-center gap-2 mb-4">
          {[...Array(maxSets + 1)].map((_, i) => (
            <div
              key={i}
              className={`w-6 h-6 rounded-full ${
                i < sets 
                  ? team === 1 ? 'bg-feather-400' : 'bg-net-400'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Score */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => subtractPoint(team)}
            disabled={!!winner}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center transition-colors"
          >
            <Minus className="w-6 h-6" />
          </button>
          
          <motion.div
            key={score}
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
            className={`text-8xl md:text-9xl font-display font-black ${
              team === 1 ? 'text-feather-300' : 'text-net-300'
            }`}
          >
            {score}
          </motion.div>
          
          <button
            onClick={() => addPoint(team)}
            disabled={!!winner}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all disabled:opacity-30 ${
              team === 1 
                ? 'bg-feather-500 hover:bg-feather-400 text-black' 
                : 'bg-net-500 hover:bg-net-400 text-black'
            }`}
          >
            <Plus className="w-8 h-8" />
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Score <span className="text-gradient">Tracker</span>
      </motion.h2>

      {/* Controls Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center gap-4 mb-6"
      >
        <button
          onClick={resetGame}
          className="btn-secondary flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          New Match
        </button>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="btn-secondary"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </motion.div>

      {/* Score Panels */}
      <div className="flex flex-col md:flex-row gap-4">
        <ScorePanel
          team={1}
          score={team1Score}
          sets={team1Sets}
          name={team1Name}
          setName={setTeam1Name}
          isServing={serving === 1}
        />
        
        <div className="flex md:flex-col items-center justify-center gap-2 py-4">
          <div className="text-4xl font-display font-bold text-white/30">VS</div>
          <div className="text-sm text-white/40">
            Set {team1Sets + team2Sets + 1}
          </div>
        </div>
        
        <ScorePanel
          team={2}
          score={team2Score}
          sets={team2Sets}
          name={team2Name}
          setName={setTeam2Name}
          isServing={serving === 2}
        />
      </div>

      {/* Game Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 glass rounded-2xl p-4 text-center"
      >
        <div className="flex items-center justify-center gap-6 text-sm text-white/60">
          <span>First to {maxScore} points (win by 2)</span>
          <span>•</span>
          <span>Best of {maxSets * 2 - 1} sets</span>
          <span>•</span>
          <span>Deuce at {deucePoint}-{deucePoint}</span>
        </div>
      </motion.div>
    </div>
  )
}

