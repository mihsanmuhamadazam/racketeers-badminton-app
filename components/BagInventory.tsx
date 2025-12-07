'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Briefcase, Plus, X, Edit2, Save, Trash2, 
  Star, ChevronDown, ChevronUp, Package
} from 'lucide-react'

interface Equipment {
  id: string
  type: 'racket' | 'shoes' | 'grip' | 'string' | 'bag' | 'shuttlecock' | 'apparel' | 'accessory'
  brand: string
  model: string
  color?: string
  notes?: string
  isPrimary?: boolean
  dateAdded: string
  image?: string
}

interface EquipmentCategory {
  type: Equipment['type']
  label: string
  icon: string
  color: string
}

const categories: EquipmentCategory[] = [
  { type: 'racket', label: 'Rackets', icon: '🏸', color: 'from-shuttle-500/20 to-shuttle-600/10' },
  { type: 'shoes', label: 'Shoes', icon: '👟', color: 'from-court-500/20 to-court-600/10' },
  { type: 'grip', label: 'Grips', icon: '🎾', color: 'from-feather-500/20 to-feather-600/10' },
  { type: 'string', label: 'Strings', icon: '🧵', color: 'from-net-500/20 to-net-600/10' },
  { type: 'bag', label: 'Bags', icon: '🎒', color: 'from-purple-500/20 to-purple-600/10' },
  { type: 'shuttlecock', label: 'Shuttlecocks', icon: '🪶', color: 'from-yellow-500/20 to-yellow-600/10' },
  { type: 'apparel', label: 'Apparel', icon: '👕', color: 'from-blue-500/20 to-blue-600/10' },
  { type: 'accessory', label: 'Accessories', icon: '🎽', color: 'from-pink-500/20 to-pink-600/10' },
]

const popularBrands: Record<Equipment['type'], string[]> = {
  racket: ['Yonex', 'Victor', 'Li-Ning', 'Babolat', 'FZ Forza', 'Apacs', 'Carlton', 'Ashaway'],
  shoes: ['Yonex', 'Victor', 'Li-Ning', 'Mizuno', 'Asics', 'Adidas', 'Nike', 'FZ Forza'],
  grip: ['Yonex', 'Victor', 'Li-Ning', 'Karakal', 'Tourna', 'Wilson', 'Babolat'],
  string: ['Yonex', 'Victor', 'Li-Ning', 'Ashaway', 'Gosen', 'Toalson', 'BG65', 'BG80'],
  bag: ['Yonex', 'Victor', 'Li-Ning', 'FZ Forza', 'Carlton', 'Apacs'],
  shuttlecock: ['Yonex', 'Victor', 'Li-Ning', 'RSL', 'Kawasaki', 'Fleet'],
  apparel: ['Yonex', 'Victor', 'Li-Ning', 'FZ Forza', 'Adidas', 'Nike'],
  accessory: ['Yonex', 'Victor', 'Li-Ning', 'Nike', 'Under Armour'],
}

export default function BagInventory() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [expandedCategory, setExpandedCategory] = useState<Equipment['type'] | null>('racket')
  const [newItem, setNewItem] = useState<Partial<Equipment>>({
    type: 'racket',
    brand: '',
    model: '',
    color: '',
    notes: '',
    isPrimary: false
  })

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('badmintonBag')
    if (saved) {
      setEquipment(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('badmintonBag', JSON.stringify(equipment))
  }, [equipment])

  const addEquipment = () => {
    if (!newItem.brand || !newItem.model) return

    const item: Equipment = {
      id: Date.now().toString(),
      type: newItem.type as Equipment['type'],
      brand: newItem.brand,
      model: newItem.model,
      color: newItem.color,
      notes: newItem.notes,
      isPrimary: newItem.isPrimary,
      dateAdded: new Date().toISOString().split('T')[0]
    }

    setEquipment(prev => [...prev, item])
    setNewItem({
      type: 'racket',
      brand: '',
      model: '',
      color: '',
      notes: '',
      isPrimary: false
    })
    setIsAddingNew(false)
  }

  const deleteEquipment = (id: string) => {
    setEquipment(prev => prev.filter(e => e.id !== id))
  }

  const togglePrimary = (id: string, type: Equipment['type']) => {
    setEquipment(prev => prev.map(e => {
      if (e.type === type) {
        return { ...e, isPrimary: e.id === id ? !e.isPrimary : false }
      }
      return e
    }))
  }

  const getEquipmentByType = (type: Equipment['type']) => {
    return equipment.filter(e => e.type === type)
  }

  const totalItems = equipment.length
  const primaryItems = equipment.filter(e => e.isPrimary)

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-display font-bold mb-4">
          My Badminton <span className="text-gradient">Bag</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Keep track of all your badminton equipment. Your gear, organized.
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="glass rounded-xl p-4 text-center">
          <Package className="w-6 h-6 mx-auto mb-2 text-shuttle-400" />
          <div className="text-2xl font-display font-bold">{totalItems}</div>
          <div className="text-xs text-white/50">Total Items</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">🏸</div>
          <div className="text-2xl font-display font-bold">{getEquipmentByType('racket').length}</div>
          <div className="text-xs text-white/50">Rackets</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">👟</div>
          <div className="text-2xl font-display font-bold">{getEquipmentByType('shoes').length}</div>
          <div className="text-xs text-white/50">Shoes</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <Star className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
          <div className="text-2xl font-display font-bold">{primaryItems.length}</div>
          <div className="text-xs text-white/50">Primary Gear</div>
        </div>
      </motion.div>

      {/* Add New Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <button
          onClick={() => setIsAddingNew(true)}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Equipment
        </button>
      </motion.div>

      {/* Add New Form */}
      <AnimatePresence>
        {isAddingNew && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl p-6 mb-6 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold">Add New Equipment</h3>
              <button
                onClick={() => setIsAddingNew(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Category Select */}
              <div>
                <label className="block text-sm text-white/60 mb-2">Category</label>
                <select
                  value={newItem.type}
                  onChange={(e) => setNewItem({ ...newItem, type: e.target.value as Equipment['type'] })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-shuttle-400"
                >
                  {categories.map(cat => (
                    <option key={cat.type} value={cat.type} className="bg-gray-900">
                      {cat.icon} {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand Select */}
              <div>
                <label className="block text-sm text-white/60 mb-2">Brand</label>
                <select
                  value={newItem.brand}
                  onChange={(e) => setNewItem({ ...newItem, brand: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-shuttle-400"
                >
                  <option value="" className="bg-gray-900">Select brand...</option>
                  {popularBrands[newItem.type as Equipment['type']]?.map(brand => (
                    <option key={brand} value={brand} className="bg-gray-900">{brand}</option>
                  ))}
                  <option value="Other" className="bg-gray-900">Other</option>
                </select>
              </div>

              {/* Model */}
              <div>
                <label className="block text-sm text-white/60 mb-2">Model</label>
                <input
                  type="text"
                  value={newItem.model}
                  onChange={(e) => setNewItem({ ...newItem, model: e.target.value })}
                  placeholder="e.g. Astrox 99 Pro"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-shuttle-400"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm text-white/60 mb-2">Color</label>
                <input
                  type="text"
                  value={newItem.color}
                  onChange={(e) => setNewItem({ ...newItem, color: e.target.value })}
                  placeholder="e.g. Cherry Sunburst"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-shuttle-400"
                />
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="block text-sm text-white/60 mb-2">Notes</label>
                <textarea
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  placeholder="String tension, purchase date, etc."
                  rows={2}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-shuttle-400 resize-none"
                />
              </div>

              {/* Primary Toggle */}
              <div className="md:col-span-2 flex items-center gap-3">
                <button
                  onClick={() => setNewItem({ ...newItem, isPrimary: !newItem.isPrimary })}
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    newItem.isPrimary 
                      ? 'bg-shuttle-500 border-shuttle-400' 
                      : 'border-white/30 hover:border-white/50'
                  }`}
                >
                  {newItem.isPrimary && <Star className="w-4 h-4 text-white" />}
                </button>
                <span className="text-sm text-white/70">Mark as primary equipment</span>
              </div>
            </div>

            <button
              onClick={addEquipment}
              disabled={!newItem.brand || !newItem.model}
              className="mt-6 btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5 inline mr-2" />
              Save Equipment
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Equipment List by Category */}
      <div className="space-y-4">
        {categories.map((category, catIndex) => {
          const items = getEquipmentByType(category.type)
          const isExpanded = expandedCategory === category.type

          return (
            <motion.div
              key={category.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.05 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category.type)}
                className={`w-full p-4 flex items-center justify-between bg-gradient-to-r ${category.color} hover:bg-white/5 transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="font-display font-bold">{category.label}</span>
                  <span className="text-sm text-white/50">({items.length})</span>
                </div>
                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 space-y-3">
                      {items.length === 0 ? (
                        <div className="text-center py-6 text-white/40">
                          No {category.label.toLowerCase()} added yet
                        </div>
                      ) : (
                        items.map((item, index) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`bg-white/5 rounded-xl p-4 ${
                              item.isPrimary ? 'border border-yellow-500/30' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-bold">{item.brand}</span>
                                  <span className="text-white/70">{item.model}</span>
                                  {item.isPrimary && (
                                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                  )}
                                </div>
                                {item.color && (
                                  <div className="text-sm text-white/50">Color: {item.color}</div>
                                )}
                                {item.notes && (
                                  <div className="text-sm text-white/40 mt-1">{item.notes}</div>
                                )}
                                <div className="text-xs text-white/30 mt-2">Added: {item.dateAdded}</div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => togglePrimary(item.id, item.type)}
                                  className={`p-2 rounded-lg transition-colors ${
                                    item.isPrimary 
                                      ? 'bg-yellow-500/20 text-yellow-400' 
                                      : 'hover:bg-white/10 text-white/50'
                                  }`}
                                  title="Set as primary"
                                >
                                  <Star className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => deleteEquipment(item.id)}
                                  className="p-2 hover:bg-red-500/20 text-white/50 hover:text-red-400 rounded-lg transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      {/* Primary Gear Summary */}
      {primaryItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 glass rounded-2xl p-6"
        >
          <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            My Primary Setup
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {primaryItems.map(item => {
              const cat = categories.find(c => c.type === item.type)
              return (
                <div 
                  key={item.id}
                  className={`bg-gradient-to-br ${cat?.color} rounded-xl p-4 border border-yellow-500/20`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{cat?.icon}</span>
                    <span className="text-xs text-white/50 uppercase tracking-wider">{cat?.label}</span>
                  </div>
                  <div className="font-bold">{item.brand}</div>
                  <div className="text-sm text-white/70">{item.model}</div>
                </div>
              )
            })}
          </div>
        </motion.div>
      )}
    </div>
  )
}

