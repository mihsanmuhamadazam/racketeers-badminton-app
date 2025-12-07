'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, RotateCcw, Trophy, Target, AlertTriangle } from 'lucide-react'

type GameState = 'idle' | 'waiting' | 'ready' | 'playing' | 'tooearly' | 'results'

interface AttemptResult {
  time: number
  position: { x: number, y: number }
  valid: boolean
}

export default function ReactionTest() {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [shuttlePosition, setShuttlePosition] = useState({ x: 50, y: 50 })
  const [attempts, setAttempts] = useState<AttemptResult[]>([])
  const [currentAttempt, setCurrentAttempt] = useState(0)
  const [startTime, setStartTime] = useState<number>(0)
  const [countdown, setCountdown] = useState(3)
  const maxAttempts = 5
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const generateRandomPosition = useCallback(() => {
    return {
      x: 15 + Math.random() * 70,
      y: 15 + Math.random() * 70
    }
  }, [])

  const clearAllTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    if (countdownRef.current) {
      clearTimeout(countdownRef.current)
      countdownRef.current = null
    }
  }, [])

  const startGame = useCallback(() => {
    clearAllTimeouts()
    setAttempts([])
    setCurrentAttempt(0)
    setCountdown(3)
    setGameState('waiting')
  }, [clearAllTimeouts])

  // Handle countdown
  useEffect(() => {
    if (gameState === 'waiting') {
      if (countdown > 0) {
        countdownRef.current = setTimeout(() => {
          setCountdown(prev => prev - 1)
        }, 1000)
      } else {
        // Countdown finished, go to ready state
        setGameState('ready')
        // Random delay before showing shuttle (1-3 seconds)
        const delay = 1000 + Math.random() * 2000
        timeoutRef.current = setTimeout(() => {
          const newPosition = generateRandomPosition()
          setShuttlePosition(newPosition)
          setStartTime(performance.now())
          setGameState('playing')
        }, delay)
      }
    }

    return () => {
      if (countdownRef.current) {
        clearTimeout(countdownRef.current)
      }
    }
  }, [gameState, countdown, generateRandomPosition])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts()
    }
  }, [clearAllTimeouts])

  const handleAreaClick = useCallback(() => {
    if (gameState === 'ready') {
      // Clicked too early!
      clearAllTimeouts()
      setGameState('tooearly')
      
      const newAttempt: AttemptResult = { 
        time: -1, 
        position: shuttlePosition,
        valid: false
      }
      const newAttempts = [...attempts, newAttempt]
      setAttempts(newAttempts)
      setCurrentAttempt(prev => prev + 1)
      
      // Wait a moment then continue or show results
      setTimeout(() => {
        if (currentAttempt + 1 >= maxAttempts) {
          setGameState('results')
        } else {
          setCountdown(3)
          setGameState('waiting')
        }
      }, 1500)
      return
    }

    if (gameState === 'playing') {
      const reactionTime = performance.now() - startTime
      
      const newAttempt: AttemptResult = { 
        time: reactionTime, 
        position: shuttlePosition,
        valid: true
      }
      const newAttempts = [...attempts, newAttempt]
      setAttempts(newAttempts)
      setCurrentAttempt(prev => prev + 1)

      if (currentAttempt + 1 >= maxAttempts) {
        setGameState('results')
      } else {
        // Continue to next attempt
        setGameState('ready')
        const delay = 800 + Math.random() * 1500
        timeoutRef.current = setTimeout(() => {
          const newPosition = generateRandomPosition()
          setShuttlePosition(newPosition)
          setStartTime(performance.now())
          setGameState('playing')
        }, delay)
      }
    }
  }, [gameState, startTime, attempts, currentAttempt, shuttlePosition, generateRandomPosition, clearAllTimeouts])

  // Calculate stats
  const validAttempts = attempts.filter(a => a.valid && a.time > 0)
  const averageTime = validAttempts.length > 0 
    ? validAttempts.reduce((sum, a) => sum + a.time, 0) / validAttempts.length 
    : 0
  const bestTime = validAttempts.length > 0 
    ? Math.min(...validAttempts.map(a => a.time)) 
    : 0

  const getReactionRating = (time: number) => {
    if (time < 200) return { label: 'Elite', color: 'text-purple-400', bg: 'bg-purple-500/20', description: 'Pro-level reflexes!' }
    if (time < 250) return { label: 'Excellent', color: 'text-shuttle-400', bg: 'bg-shuttle-500/20', description: 'Outstanding reaction time' }
    if (time < 300) return { label: 'Good', color: 'text-court-400', bg: 'bg-court-500/20', description: 'Above average reflexes' }
    if (time < 350) return { label: 'Average', color: 'text-feather-400', bg: 'bg-feather-500/20', description: 'Room for improvement' }
    return { label: 'Keep Practicing', color: 'text-white/60', bg: 'bg-white/10', description: 'Practice makes perfect!' }
  }

  const rating = averageTime > 0 ? getReactionRating(averageTime) : null

  return (
    <div className="max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Reaction <span className="text-gradient">Time Test</span>
      </motion.h2>

      {/* Game Area */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        <div 
          onClick={handleAreaClick}
          className={`relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden select-none transition-all duration-300 ${
            gameState === 'ready' ? 'bg-net-500/30 cursor-pointer' :
            gameState === 'playing' ? 'bg-court-500/30 cursor-crosshair' :
            gameState === 'tooearly' ? 'bg-red-500/30' :
            'bg-white/5 cursor-default'
          }`}
          style={{ touchAction: 'manipulation' }}
        >
          {/* Court lines background */}
          <div className="absolute inset-0 bg-court-lines opacity-20 pointer-events-none" />

          {/* Game States */}
          <AnimatePresence mode="wait">
            {gameState === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6"
              >
                <div className="text-8xl mb-6">🏸</div>
                <h3 className="text-2xl font-display font-bold mb-2">Reaction Time Test</h3>
                <p className="text-white/60 mb-6 text-center max-w-md">
                  Click anywhere on the court as fast as you can when the shuttlecock appears!
                  You'll have {maxAttempts} attempts.
                </p>
                <button onClick={startGame} className="btn-primary flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Start Test
                </button>
              </motion.div>
            )}

            {gameState === 'waiting' && (
              <motion.div
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <motion.div
                  key={countdown}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-8xl font-display font-black text-shuttle-400"
                >
                  {countdown}
                </motion.div>
                <p className="text-white/60 mt-4">Get ready...</p>
              </motion.div>
            )}

            {gameState === 'ready' && (
              <motion.div
                key="ready"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-xl font-display text-net-300 mb-4"
                >
                  Wait for it...
                </motion.div>
                <p className="text-sm text-white/40">Don't click yet!</p>
              </motion.div>
            )}

            {gameState === 'playing' && (
              <motion.div
                key={`shuttle-${currentAttempt}`}
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                className="absolute"
                style={{
                  left: `${shuttlePosition.x}%`,
                  top: `${shuttlePosition.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="relative">
                  <div className="text-6xl md:text-7xl filter drop-shadow-lg">🏸</div>
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 bg-court-400 rounded-full blur-xl -z-10"
                  />
                </div>
              </motion.div>
            )}

            {gameState === 'tooearly' && (
              <motion.div
                key="tooearly"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <AlertTriangle className="w-16 h-16 text-red-400 mb-4" />
                <h3 className="text-2xl font-display font-bold text-red-400 mb-2">Too Early!</h3>
                <p className="text-white/60">Wait for the shuttlecock to appear</p>
              </motion.div>
            )}

            {gameState === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6"
              >
                <Trophy className="w-16 h-16 text-shuttle-400 mb-4" />
                <h3 className="text-3xl font-display font-bold mb-6">Results</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6 w-full max-w-xs">
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-4xl font-display font-bold text-shuttle-400">
                      {Math.round(averageTime)}
                    </div>
                    <div className="text-sm text-white/50">Average (ms)</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-4xl font-display font-bold text-court-400">
                      {Math.round(bestTime)}
                    </div>
                    <div className="text-sm text-white/50">Best (ms)</div>
                  </div>
                </div>

                {rating && (
                  <div className={`mb-6 text-center px-6 py-3 rounded-xl ${rating.bg}`}>
                    <div className={`text-2xl font-display font-bold ${rating.color}`}>
                      {rating.label}
                    </div>
                    <div className="text-white/60 text-sm">{rating.description}</div>
                  </div>
                )}

                {/* Attempt breakdown */}
                <div className="flex gap-2 mb-6">
                  {attempts.map((attempt, i) => (
                    <div
                      key={i}
                      className={`w-12 h-12 rounded-lg flex items-center justify-center text-xs font-bold ${
                        !attempt.valid 
                          ? 'bg-red-500/20 text-red-400' 
                          : attempt.time < 250 
                            ? 'bg-court-500/20 text-court-400'
                            : 'bg-shuttle-500/20 text-shuttle-400'
                      }`}
                    >
                      {attempt.valid ? Math.round(attempt.time) : '✗'}
                    </div>
                  ))}
                </div>

                <button onClick={startGame} className="btn-primary flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Attempt Counter */}
          {(gameState === 'ready' || gameState === 'playing' || gameState === 'waiting') && (
            <div className="absolute top-4 left-4 glass rounded-xl px-4 py-2 pointer-events-none">
              <div className="text-sm text-white/60">Attempt</div>
              <div className="text-xl font-display font-bold">
                {currentAttempt + 1} / {maxAttempts}
              </div>
            </div>
          )}

          {/* Live Results */}
          {attempts.length > 0 && gameState !== 'results' && gameState !== 'idle' && (
            <div className="absolute top-4 right-4 glass rounded-xl px-4 py-2 pointer-events-none">
              <div className="text-sm text-white/60">Results</div>
              <div className="flex gap-1 mt-1">
                {attempts.map((attempt, i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center ${
                      !attempt.valid 
                        ? 'bg-red-500/30 text-red-300' 
                        : 'bg-court-500/30 text-court-300'
                    }`}
                  >
                    {attempt.valid ? '✓' : '✗'}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 glass rounded-2xl p-4"
      >
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-feather-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-feather-300 mb-1">Pro Tips</h4>
            <ul className="text-sm text-white/60 space-y-1">
              <li>• Professional badminton players have reaction times of 150-200ms</li>
              <li>• Average humans react in 200-300ms</li>
              <li>• Click anywhere on the court when the shuttlecock appears</li>
              <li>• Don't click too early or your attempt won't count!</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
