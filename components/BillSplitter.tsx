'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Users, DollarSign, Package, Plus, Minus, Trash2, Share2, Copy, Check } from 'lucide-react'

interface Expense {
  id: number
  type: 'court' | 'shuttle'
  description: string
  amount: number
  quantity?: number
  pricePerUnit?: number
}

export default function BillSplitter() {
  const [playerCount, setPlayerCount] = useState(6)
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, type: 'court', description: 'Court Booking (2 hours)', amount: 40 },
    { id: 2, type: 'shuttle', description: 'Shuttlecocks', amount: 24, quantity: 2, pricePerUnit: 12 },
  ])
  const [newShuttlePrice, setNewShuttlePrice] = useState(12)
  const [newShuttleQty, setNewShuttleQty] = useState(1)
  const [courtCost, setCourtCost] = useState(40)
  const [copied, setCopied] = useState(false)

  const totalAmount = useMemo(() => 
    expenses.reduce((sum, e) => sum + e.amount, 0)
  , [expenses])

  const perPerson = useMemo(() => 
    playerCount > 0 ? totalAmount / playerCount : 0
  , [totalAmount, playerCount])

  const addShuttles = () => {
    const newExpense: Expense = {
      id: Date.now(),
      type: 'shuttle',
      description: `Shuttlecocks (x${newShuttleQty})`,
      amount: newShuttlePrice * newShuttleQty,
      quantity: newShuttleQty,
      pricePerUnit: newShuttlePrice
    }
    setExpenses([...expenses, newExpense])
  }

  const updateCourtCost = (cost: number) => {
    setCourtCost(cost)
    setExpenses(expenses.map(e => 
      e.type === 'court' ? { ...e, amount: cost } : e
    ))
  }

  const removeExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const generateSummary = () => {
    let summary = `🏸 Badminton Session Bill Split\n\n`
    summary += `👥 Players: ${playerCount}\n\n`
    summary += `📝 Expenses:\n`
    expenses.forEach(e => {
      summary += `  • ${e.description}: $${e.amount.toFixed(2)}\n`
    })
    summary += `\n💰 Total: $${totalAmount.toFixed(2)}\n`
    summary += `💵 Per Person: $${perPerson.toFixed(2)}`
    return summary
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(generateSummary())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-display font-bold mb-8 text-center"
      >
        Bill <span className="text-gradient">Splitter</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Player Count */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-shuttle-400" />
              Number of Players
            </h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPlayerCount(Math.max(1, playerCount - 1))}
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="flex-1 text-center">
                <input
                  type="number"
                  value={playerCount}
                  onChange={(e) => setPlayerCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-4xl font-display font-bold text-center bg-transparent border-none focus:outline-none"
                />
                <div className="text-sm text-white/50">players</div>
              </div>
              <button
                onClick={() => setPlayerCount(playerCount + 1)}
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Court Cost */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-court-400" />
              Court Booking Cost
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-white/50">$</span>
              <input
                type="number"
                value={courtCost}
                onChange={(e) => updateCourtCost(parseFloat(e.target.value) || 0)}
                className="input-field text-2xl font-display font-bold"
                step="0.01"
              />
            </div>
          </div>

          {/* Shuttles */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-feather-400" />
              Add Shuttlecocks
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm text-white/50 mb-1 block">Price per tube</label>
                <div className="flex items-center gap-2">
                  <span className="text-white/50">$</span>
                  <input
                    type="number"
                    value={newShuttlePrice}
                    onChange={(e) => setNewShuttlePrice(parseFloat(e.target.value) || 0)}
                    className="input-field"
                    step="0.01"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/50 mb-1 block">Quantity</label>
                <input
                  type="number"
                  value={newShuttleQty}
                  onChange={(e) => setNewShuttleQty(parseInt(e.target.value) || 1)}
                  className="input-field"
                  min="1"
                />
              </div>
            </div>
            <button onClick={addShuttles} className="btn-secondary w-full flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add to Bill (${(newShuttlePrice * newShuttleQty).toFixed(2)})
            </button>
          </div>
        </motion.div>

        {/* Summary Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-net-400" />
            Bill Summary
          </h3>

          {/* Expense List */}
          <div className="space-y-3 mb-6">
            {expenses.map((expense) => (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    expense.type === 'court' ? 'bg-court-500/30' : 'bg-feather-500/30'
                  }`}>
                    {expense.type === 'court' ? '🏟️' : '🏸'}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{expense.description}</div>
                    {expense.quantity && (
                      <div className="text-xs text-white/40">
                        {expense.quantity} × ${expense.pricePerUnit?.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold">${expense.amount.toFixed(2)}</span>
                  {expense.type === 'shuttle' && (
                    <button 
                      onClick={() => removeExpense(expense.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-net-500/30 rounded transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-net-400" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-white/10 pt-4 space-y-3">
            <div className="flex justify-between text-lg">
              <span className="text-white/60">Total</span>
              <span className="font-display font-bold">${totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span className="text-white/60">Players</span>
              <span className="font-display font-bold">{playerCount}</span>
            </div>
            
            <div className="bg-gradient-to-r from-shuttle-500/20 to-court-500/20 rounded-xl p-4 mt-4">
              <div className="text-sm text-white/60 mb-1">Per Person</div>
              <motion.div 
                key={perPerson}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl font-display font-black text-shuttle-300"
              >
                ${perPerson.toFixed(2)}
              </motion.div>
            </div>
          </div>

          {/* Share Button */}
          <button 
            onClick={copyToClipboard}
            className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy Summary'}
          </button>
        </motion.div>
      </div>
    </div>
  )
}

