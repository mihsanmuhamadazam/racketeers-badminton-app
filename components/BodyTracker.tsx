'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Activity, X, Clock, AlertTriangle, CheckCircle, 
  Flame, Droplets, Moon, ArrowRight, History
} from 'lucide-react'

interface BodyPart {
  id: string
  name: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  commonInjuries: string[]
}

interface SoreSpot {
  bodyPartId: string
  severity: 1 | 2 | 3 // 1 = mild, 2 = moderate, 3 = severe
  dateAdded: string
  notes?: string
}

interface RecoveryTip {
  title: string
  description: string
  duration?: string
  icon: 'ice' | 'heat' | 'rest' | 'stretch' | 'massage' | 'exercise'
}

interface BodyPartRecovery {
  bodyPartId: string
  name: string
  tips: RecoveryTip[]
  warning?: string
  restDays: number
}

const bodyParts: BodyPart[] = [
  { id: 'head', name: 'Head', position: { x: 50, y: 5 }, size: { width: 12, height: 8 }, commonInjuries: ['Headache', 'Dizziness'] },
  { id: 'neck', name: 'Neck', position: { x: 50, y: 13 }, size: { width: 8, height: 4 }, commonInjuries: ['Neck strain', 'Stiffness'] },
  { id: 'left-shoulder', name: 'Left Shoulder', position: { x: 32, y: 18 }, size: { width: 12, height: 8 }, commonInjuries: ['Rotator cuff', 'Impingement'] },
  { id: 'right-shoulder', name: 'Right Shoulder', position: { x: 68, y: 18 }, size: { width: 12, height: 8 }, commonInjuries: ['Rotator cuff', 'Impingement'] },
  { id: 'chest', name: 'Chest', position: { x: 50, y: 24 }, size: { width: 20, height: 10 }, commonInjuries: ['Muscle strain', 'Tightness'] },
  { id: 'upper-back', name: 'Upper Back', position: { x: 50, y: 22 }, size: { width: 18, height: 8 }, commonInjuries: ['Muscle tension', 'Thoracic pain'] },
  { id: 'left-arm', name: 'Left Arm', position: { x: 24, y: 30 }, size: { width: 8, height: 16 }, commonInjuries: ['Tennis elbow', 'Bicep strain'] },
  { id: 'right-arm', name: 'Right Arm', position: { x: 76, y: 30 }, size: { width: 8, height: 16 }, commonInjuries: ['Tennis elbow', 'Bicep strain'] },
  { id: 'left-elbow', name: 'Left Elbow', position: { x: 24, y: 36 }, size: { width: 6, height: 6 }, commonInjuries: ['Tennis elbow', 'Bursitis'] },
  { id: 'right-elbow', name: 'Right Elbow', position: { x: 76, y: 36 }, size: { width: 6, height: 6 }, commonInjuries: ['Tennis elbow', 'Bursitis'] },
  { id: 'left-wrist', name: 'Left Wrist', position: { x: 20, y: 48 }, size: { width: 6, height: 5 }, commonInjuries: ['Wrist sprain', 'Tendinitis'] },
  { id: 'right-wrist', name: 'Right Wrist', position: { x: 80, y: 48 }, size: { width: 6, height: 5 }, commonInjuries: ['Wrist sprain', 'Tendinitis'] },
  { id: 'core', name: 'Core/Abdomen', position: { x: 50, y: 38 }, size: { width: 16, height: 12 }, commonInjuries: ['Abdominal strain', 'Side stitch'] },
  { id: 'lower-back', name: 'Lower Back', position: { x: 50, y: 42 }, size: { width: 16, height: 10 }, commonInjuries: ['Lower back pain', 'Muscle spasm'] },
  { id: 'hip-left', name: 'Left Hip', position: { x: 38, y: 50 }, size: { width: 10, height: 8 }, commonInjuries: ['Hip flexor strain', 'Bursitis'] },
  { id: 'hip-right', name: 'Right Hip', position: { x: 62, y: 50 }, size: { width: 10, height: 8 }, commonInjuries: ['Hip flexor strain', 'Bursitis'] },
  { id: 'left-thigh', name: 'Left Thigh', position: { x: 38, y: 60 }, size: { width: 10, height: 14 }, commonInjuries: ['Hamstring strain', 'Quad strain'] },
  { id: 'right-thigh', name: 'Right Thigh', position: { x: 62, y: 60 }, size: { width: 10, height: 14 }, commonInjuries: ['Hamstring strain', 'Quad strain'] },
  { id: 'left-knee', name: 'Left Knee', position: { x: 38, y: 72 }, size: { width: 8, height: 6 }, commonInjuries: ['Patellar tendinitis', 'MCL strain'] },
  { id: 'right-knee', name: 'Right Knee', position: { x: 62, y: 72 }, size: { width: 8, height: 6 }, commonInjuries: ['Patellar tendinitis', 'MCL strain'] },
  { id: 'left-calf', name: 'Left Calf', position: { x: 38, y: 80 }, size: { width: 8, height: 10 }, commonInjuries: ['Calf strain', 'Achilles tendinitis'] },
  { id: 'right-calf', name: 'Right Calf', position: { x: 62, y: 80 }, size: { width: 8, height: 10 }, commonInjuries: ['Calf strain', 'Achilles tendinitis'] },
  { id: 'left-ankle', name: 'Left Ankle', position: { x: 38, y: 90 }, size: { width: 6, height: 5 }, commonInjuries: ['Ankle sprain', 'Achilles pain'] },
  { id: 'right-ankle', name: 'Right Ankle', position: { x: 62, y: 90 }, size: { width: 6, height: 5 }, commonInjuries: ['Ankle sprain', 'Achilles pain'] },
  { id: 'left-foot', name: 'Left Foot', position: { x: 38, y: 96 }, size: { width: 8, height: 4 }, commonInjuries: ['Plantar fasciitis', 'Foot pain'] },
  { id: 'right-foot', name: 'Right Foot', position: { x: 62, y: 96 }, size: { width: 8, height: 4 }, commonInjuries: ['Plantar fasciitis', 'Foot pain'] },
]

const recoveryData: Record<string, BodyPartRecovery> = {
  'head': {
    bodyPartId: 'head',
    name: 'Head',
    tips: [
      { title: 'Rest in Dark Room', description: 'Reduce screen time and rest in a dimly lit room', duration: '30-60 min', icon: 'rest' },
      { title: 'Stay Hydrated', description: 'Drink plenty of water, dehydration can cause headaches', duration: 'Ongoing', icon: 'ice' },
      { title: 'Neck Stretches', description: 'Gentle neck rolls and stretches can relieve tension headaches', duration: '5-10 min', icon: 'stretch' },
    ],
    warning: 'Seek medical attention if headaches persist or are severe',
    restDays: 1
  },
  'neck': {
    bodyPartId: 'neck',
    name: 'Neck',
    tips: [
      { title: 'Heat Therapy', description: 'Apply warm compress to relax tight muscles', duration: '15-20 min', icon: 'heat' },
      { title: 'Gentle Stretches', description: 'Slowly tilt head side to side, hold each position', duration: '30 sec each', icon: 'stretch' },
      { title: 'Posture Check', description: 'Ensure proper posture during play and daily activities', icon: 'exercise' },
    ],
    restDays: 2
  },
  'left-shoulder': {
    bodyPartId: 'left-shoulder',
    name: 'Left Shoulder',
    tips: [
      { title: 'Ice Application', description: 'Apply ice pack wrapped in towel to reduce inflammation', duration: '15-20 min', icon: 'ice' },
      { title: 'Pendulum Exercises', description: 'Let arm hang and make small circles to maintain mobility', duration: '2-3 min', icon: 'exercise' },
      { title: 'Rotator Cuff Stretches', description: 'Cross-body arm stretch and doorway stretch', duration: '30 sec each', icon: 'stretch' },
      { title: 'Rest from Overhead Shots', description: 'Avoid smashes and high clears until pain subsides', icon: 'rest' },
    ],
    warning: 'If pain persists more than a week, consult a physiotherapist',
    restDays: 3
  },
  'right-shoulder': {
    bodyPartId: 'right-shoulder',
    name: 'Right Shoulder',
    tips: [
      { title: 'Ice Application', description: 'Apply ice pack wrapped in towel to reduce inflammation', duration: '15-20 min', icon: 'ice' },
      { title: 'Pendulum Exercises', description: 'Let arm hang and make small circles to maintain mobility', duration: '2-3 min', icon: 'exercise' },
      { title: 'Rotator Cuff Stretches', description: 'Cross-body arm stretch and doorway stretch', duration: '30 sec each', icon: 'stretch' },
      { title: 'Rest from Overhead Shots', description: 'Avoid smashes and high clears until pain subsides', icon: 'rest' },
    ],
    warning: 'Racket arm injuries are common - consider checking your technique',
    restDays: 3
  },
  'right-elbow': {
    bodyPartId: 'right-elbow',
    name: 'Right Elbow (Racket Arm)',
    tips: [
      { title: 'Ice Therapy', description: 'Ice the outer elbow to reduce inflammation', duration: '15 min, 3x daily', icon: 'ice' },
      { title: 'Forearm Stretches', description: 'Extend arm, pull fingers back gently', duration: '30 sec, repeat', icon: 'stretch' },
      { title: 'Eccentric Exercises', description: 'Wrist curls with light weight, slow lowering phase', duration: '3 sets of 15', icon: 'exercise' },
      { title: 'Grip Check', description: 'Ensure grip size is correct - too small causes strain', icon: 'rest' },
    ],
    warning: 'Tennis elbow is common in badminton - rest is crucial for recovery',
    restDays: 5
  },
  'left-elbow': {
    bodyPartId: 'left-elbow',
    name: 'Left Elbow',
    tips: [
      { title: 'Ice Therapy', description: 'Ice the elbow to reduce inflammation', duration: '15 min, 3x daily', icon: 'ice' },
      { title: 'Forearm Stretches', description: 'Extend arm, pull fingers back gently', duration: '30 sec, repeat', icon: 'stretch' },
      { title: 'Rest', description: 'Avoid activities that aggravate the pain', icon: 'rest' },
    ],
    restDays: 4
  },
  'right-wrist': {
    bodyPartId: 'right-wrist',
    name: 'Right Wrist',
    tips: [
      { title: 'Ice & Compress', description: 'Ice and use compression bandage if swollen', duration: '15-20 min', icon: 'ice' },
      { title: 'Wrist Circles', description: 'Gentle circular motions to maintain flexibility', duration: '1 min each direction', icon: 'stretch' },
      { title: 'Grip Strengthening', description: 'Squeeze a stress ball when pain-free', duration: '3 sets of 10', icon: 'exercise' },
    ],
    warning: 'Wrist injuries affect your grip - ensure proper technique',
    restDays: 4
  },
  'left-wrist': {
    bodyPartId: 'left-wrist',
    name: 'Left Wrist',
    tips: [
      { title: 'Ice & Compress', description: 'Ice and use compression bandage if swollen', duration: '15-20 min', icon: 'ice' },
      { title: 'Wrist Circles', description: 'Gentle circular motions to maintain flexibility', duration: '1 min each direction', icon: 'stretch' },
      { title: 'Rest', description: 'Avoid activities that strain the wrist', icon: 'rest' },
    ],
    restDays: 3
  },
  'lower-back': {
    bodyPartId: 'lower-back',
    name: 'Lower Back',
    tips: [
      { title: 'Heat Therapy', description: 'Apply heat pad to relax tight muscles', duration: '20 min', icon: 'heat' },
      { title: 'Cat-Cow Stretches', description: 'On hands and knees, arch and round back alternately', duration: '10 reps', icon: 'stretch' },
      { title: 'Core Strengthening', description: 'Planks and bird-dogs when pain-free', duration: '30 sec holds', icon: 'exercise' },
      { title: 'Avoid Deep Lunges', description: 'Limit explosive movements until recovered', icon: 'rest' },
    ],
    warning: 'Lower back pain can be serious - rest if pain is sharp or radiating',
    restDays: 4
  },
  'core': {
    bodyPartId: 'core',
    name: 'Core/Abdomen',
    tips: [
      { title: 'Rest', description: 'Avoid sudden twisting movements', icon: 'rest' },
      { title: 'Gentle Stretching', description: 'Cobra pose and child\'s pose', duration: '30 sec each', icon: 'stretch' },
      { title: 'Deep Breathing', description: 'Diaphragmatic breathing to relax muscles', duration: '5 min', icon: 'rest' },
    ],
    restDays: 3
  },
  'left-knee': {
    bodyPartId: 'left-knee',
    name: 'Left Knee',
    tips: [
      { title: 'RICE Protocol', description: 'Rest, Ice, Compression, Elevation', duration: 'First 48 hours', icon: 'ice' },
      { title: 'Quad Stretches', description: 'Standing quad stretch, hold onto support', duration: '30 sec each leg', icon: 'stretch' },
      { title: 'Straight Leg Raises', description: 'Strengthen quads without bending knee', duration: '3 sets of 10', icon: 'exercise' },
      { title: 'Proper Footwear', description: 'Ensure shoes have good cushioning and support', icon: 'rest' },
    ],
    warning: 'Knee injuries are common from lunging - consider knee support',
    restDays: 5
  },
  'right-knee': {
    bodyPartId: 'right-knee',
    name: 'Right Knee',
    tips: [
      { title: 'RICE Protocol', description: 'Rest, Ice, Compression, Elevation', duration: 'First 48 hours', icon: 'ice' },
      { title: 'Quad Stretches', description: 'Standing quad stretch, hold onto support', duration: '30 sec each leg', icon: 'stretch' },
      { title: 'Straight Leg Raises', description: 'Strengthen quads without bending knee', duration: '3 sets of 10', icon: 'exercise' },
      { title: 'Proper Footwear', description: 'Ensure shoes have good cushioning and support', icon: 'rest' },
    ],
    warning: 'Knee injuries are common from lunging - consider knee support',
    restDays: 5
  },
  'left-ankle': {
    bodyPartId: 'left-ankle',
    name: 'Left Ankle',
    tips: [
      { title: 'RICE Protocol', description: 'Rest, Ice, Compression, Elevation immediately', duration: 'First 72 hours', icon: 'ice' },
      { title: 'Ankle Circles', description: 'Gentle range of motion exercises when pain decreases', duration: '10 each direction', icon: 'stretch' },
      { title: 'Balance Training', description: 'Single leg stands when pain-free', duration: '30 sec each', icon: 'exercise' },
      { title: 'Ankle Support', description: 'Use ankle brace when returning to play', icon: 'rest' },
    ],
    warning: 'Ankle sprains need proper healing to prevent recurring injuries',
    restDays: 7
  },
  'right-ankle': {
    bodyPartId: 'right-ankle',
    name: 'Right Ankle',
    tips: [
      { title: 'RICE Protocol', description: 'Rest, Ice, Compression, Elevation immediately', duration: 'First 72 hours', icon: 'ice' },
      { title: 'Ankle Circles', description: 'Gentle range of motion exercises when pain decreases', duration: '10 each direction', icon: 'stretch' },
      { title: 'Balance Training', description: 'Single leg stands when pain-free', duration: '30 sec each', icon: 'exercise' },
      { title: 'Ankle Support', description: 'Use ankle brace when returning to play', icon: 'rest' },
    ],
    warning: 'Ankle sprains need proper healing to prevent recurring injuries',
    restDays: 7
  },
  'left-calf': {
    bodyPartId: 'left-calf',
    name: 'Left Calf',
    tips: [
      { title: 'Calf Stretches', description: 'Wall stretch with leg extended behind', duration: '30 sec, 3 times', icon: 'stretch' },
      { title: 'Foam Rolling', description: 'Roll calf muscles gently', duration: '2-3 min', icon: 'massage' },
      { title: 'Heel Raises', description: 'Strengthen calf when pain-free', duration: '3 sets of 15', icon: 'exercise' },
    ],
    restDays: 4
  },
  'right-calf': {
    bodyPartId: 'right-calf',
    name: 'Right Calf',
    tips: [
      { title: 'Calf Stretches', description: 'Wall stretch with leg extended behind', duration: '30 sec, 3 times', icon: 'stretch' },
      { title: 'Foam Rolling', description: 'Roll calf muscles gently', duration: '2-3 min', icon: 'massage' },
      { title: 'Heel Raises', description: 'Strengthen calf when pain-free', duration: '3 sets of 15', icon: 'exercise' },
    ],
    restDays: 4
  },
  'left-thigh': {
    bodyPartId: 'left-thigh',
    name: 'Left Thigh',
    tips: [
      { title: 'Ice Initially', description: 'Apply ice if acute strain', duration: '15-20 min', icon: 'ice' },
      { title: 'Hamstring Stretch', description: 'Seated forward fold or standing toe touch', duration: '30 sec', icon: 'stretch' },
      { title: 'Quad Stretch', description: 'Standing quad stretch holding foot behind', duration: '30 sec', icon: 'stretch' },
      { title: 'Gentle Walking', description: 'Light activity to promote blood flow', duration: '10-15 min', icon: 'exercise' },
    ],
    restDays: 4
  },
  'right-thigh': {
    bodyPartId: 'right-thigh',
    name: 'Right Thigh',
    tips: [
      { title: 'Ice Initially', description: 'Apply ice if acute strain', duration: '15-20 min', icon: 'ice' },
      { title: 'Hamstring Stretch', description: 'Seated forward fold or standing toe touch', duration: '30 sec', icon: 'stretch' },
      { title: 'Quad Stretch', description: 'Standing quad stretch holding foot behind', duration: '30 sec', icon: 'stretch' },
      { title: 'Gentle Walking', description: 'Light activity to promote blood flow', duration: '10-15 min', icon: 'exercise' },
    ],
    restDays: 4
  },
  'hip-left': {
    bodyPartId: 'hip-left',
    name: 'Left Hip',
    tips: [
      { title: 'Hip Flexor Stretch', description: 'Kneeling lunge stretch', duration: '30 sec each side', icon: 'stretch' },
      { title: 'Pigeon Pose', description: 'Yoga pose to open hip', duration: '1-2 min', icon: 'stretch' },
      { title: 'Glute Bridges', description: 'Strengthen hip stabilizers', duration: '3 sets of 12', icon: 'exercise' },
    ],
    restDays: 3
  },
  'hip-right': {
    bodyPartId: 'hip-right',
    name: 'Right Hip',
    tips: [
      { title: 'Hip Flexor Stretch', description: 'Kneeling lunge stretch', duration: '30 sec each side', icon: 'stretch' },
      { title: 'Pigeon Pose', description: 'Yoga pose to open hip', duration: '1-2 min', icon: 'stretch' },
      { title: 'Glute Bridges', description: 'Strengthen hip stabilizers', duration: '3 sets of 12', icon: 'exercise' },
    ],
    restDays: 3
  },
  'left-foot': {
    bodyPartId: 'left-foot',
    name: 'Left Foot',
    tips: [
      { title: 'Roll with Ball', description: 'Roll foot on tennis ball or frozen water bottle', duration: '5 min', icon: 'massage' },
      { title: 'Toe Stretches', description: 'Spread and scrunch toes, towel scrunches', duration: '2-3 min', icon: 'stretch' },
      { title: 'Arch Support', description: 'Use insoles if you have flat feet', icon: 'rest' },
    ],
    warning: 'Plantar fasciitis can be chronic - address early',
    restDays: 3
  },
  'right-foot': {
    bodyPartId: 'right-foot',
    name: 'Right Foot',
    tips: [
      { title: 'Roll with Ball', description: 'Roll foot on tennis ball or frozen water bottle', duration: '5 min', icon: 'massage' },
      { title: 'Toe Stretches', description: 'Spread and scrunch toes, towel scrunches', duration: '2-3 min', icon: 'stretch' },
      { title: 'Arch Support', description: 'Use insoles if you have flat feet', icon: 'rest' },
    ],
    warning: 'Plantar fasciitis can be chronic - address early',
    restDays: 3
  },
  'chest': {
    bodyPartId: 'chest',
    name: 'Chest',
    tips: [
      { title: 'Rest', description: 'Avoid overhead movements temporarily', icon: 'rest' },
      { title: 'Doorway Stretch', description: 'Place arms on door frame and lean forward', duration: '30 sec', icon: 'stretch' },
      { title: 'Deep Breathing', description: 'Gentle deep breaths to stretch chest muscles', duration: '5 min', icon: 'rest' },
    ],
    restDays: 2
  },
  'upper-back': {
    bodyPartId: 'upper-back',
    name: 'Upper Back',
    tips: [
      { title: 'Heat Therapy', description: 'Apply warm compress to relax muscles', duration: '15-20 min', icon: 'heat' },
      { title: 'Thoracic Extension', description: 'Foam roller under upper back, extend over it', duration: '2-3 min', icon: 'stretch' },
      { title: 'Rows', description: 'Strengthen upper back with resistance bands', duration: '3 sets of 12', icon: 'exercise' },
    ],
    restDays: 2
  },
  'left-arm': {
    bodyPartId: 'left-arm',
    name: 'Left Arm',
    tips: [
      { title: 'Rest', description: 'Avoid heavy lifting', icon: 'rest' },
      { title: 'Bicep Stretch', description: 'Extend arm back against wall', duration: '30 sec', icon: 'stretch' },
      { title: 'Light Movement', description: 'Gentle arm circles to maintain mobility', duration: '1-2 min', icon: 'exercise' },
    ],
    restDays: 2
  },
  'right-arm': {
    bodyPartId: 'right-arm',
    name: 'Right Arm',
    tips: [
      { title: 'Ice if Acute', description: 'Apply ice if recent strain', duration: '15 min', icon: 'ice' },
      { title: 'Bicep/Tricep Stretch', description: 'Stretch both muscle groups', duration: '30 sec each', icon: 'stretch' },
      { title: 'Rest from Play', description: 'Avoid badminton until pain subsides', icon: 'rest' },
    ],
    warning: 'Racket arm needs special attention',
    restDays: 3
  },
}

// Add default recovery for any missing body parts
const getRecoveryData = (bodyPartId: string): BodyPartRecovery => {
  if (recoveryData[bodyPartId]) {
    return recoveryData[bodyPartId]
  }
  const bodyPart = bodyParts.find(bp => bp.id === bodyPartId)
  return {
    bodyPartId,
    name: bodyPart?.name || 'Unknown',
    tips: [
      { title: 'Rest', description: 'Allow the area to recover', icon: 'rest' },
      { title: 'Ice/Heat', description: 'Apply ice for acute pain, heat for chronic tension', duration: '15-20 min', icon: 'ice' },
      { title: 'Gentle Stretching', description: 'Light stretches when pain permits', icon: 'stretch' },
    ],
    restDays: 2
  }
}

const getIconComponent = (icon: RecoveryTip['icon']) => {
  switch (icon) {
    case 'ice': return <Droplets className="w-5 h-5 text-blue-400" />
    case 'heat': return <Flame className="w-5 h-5 text-orange-400" />
    case 'rest': return <Moon className="w-5 h-5 text-purple-400" />
    case 'stretch': return <Activity className="w-5 h-5 text-green-400" />
    case 'massage': return <Activity className="w-5 h-5 text-pink-400" />
    case 'exercise': return <Activity className="w-5 h-5 text-yellow-400" />
    default: return <Activity className="w-5 h-5" />
  }
}

export default function BodyTracker() {
  const [soreSpots, setSoreSpots] = useState<SoreSpot[]>([])
  const [selectedPart, setSelectedPart] = useState<string | null>(null)
  const [showingSeverityFor, setShowingSeverityFor] = useState<string | null>(null)
  const [hoveredPart, setHoveredPart] = useState<string | null>(null)

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bodyTracker')
    if (saved) {
      setSoreSpots(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('bodyTracker', JSON.stringify(soreSpots))
  }, [soreSpots])

  const handleBodyPartClick = (partId: string) => {
    const existingSpot = soreSpots.find(s => s.bodyPartId === partId)
    if (existingSpot) {
      setSelectedPart(partId)
    } else {
      setShowingSeverityFor(partId)
    }
  }

  const addSoreSpot = (partId: string, severity: 1 | 2 | 3) => {
    const newSpot: SoreSpot = {
      bodyPartId: partId,
      severity,
      dateAdded: new Date().toISOString().split('T')[0]
    }
    setSoreSpots(prev => [...prev.filter(s => s.bodyPartId !== partId), newSpot])
    setShowingSeverityFor(null)
    setSelectedPart(partId)
  }

  const removeSoreSpot = (partId: string) => {
    setSoreSpots(prev => prev.filter(s => s.bodyPartId !== partId))
    setSelectedPart(null)
  }

  const getSeverityColor = (severity: number) => {
    switch (severity) {
      case 1: return 'bg-yellow-500'
      case 2: return 'bg-orange-500'
      case 3: return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getSeverityLabel = (severity: number) => {
    switch (severity) {
      case 1: return 'Mild'
      case 2: return 'Moderate'
      case 3: return 'Severe'
      default: return 'Unknown'
    }
  }

  const selectedPartData = selectedPart ? getRecoveryData(selectedPart) : null
  const selectedSoreSpot = selectedPart ? soreSpots.find(s => s.bodyPartId === selectedPart) : null

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-display font-bold mb-4">
          Body <span className="text-gradient">Tracker</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Click on any body part that feels sore to get personalized recovery advice
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Body Diagram */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-shuttle-400" />
            Select Affected Area
          </h3>

          <div className="relative w-full aspect-[1/2] max-w-[300px] mx-auto">
            {/* Human Body SVG Outline */}
            <svg viewBox="0 0 100 200" className="w-full h-full">
              {/* Head */}
              <ellipse cx="50" cy="12" rx="10" ry="10" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Neck */}
              <rect x="46" y="22" width="8" height="6" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Torso */}
              <path d="M 30 28 L 70 28 L 72 90 L 58 92 L 58 100 L 42 100 L 42 92 L 28 90 Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Left Arm */}
              <path d="M 30 28 L 20 32 L 14 70 L 10 90 L 16 92 L 22 72 L 26 50 L 30 36" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Right Arm */}
              <path d="M 70 28 L 80 32 L 86 70 L 90 90 L 84 92 L 78 72 L 74 50 L 70 36" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Left Leg */}
              <path d="M 42 100 L 38 140 L 34 180 L 32 195 L 44 195 L 44 182 L 46 140 L 48 100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              {/* Right Leg */}
              <path d="M 58 100 L 62 140 L 66 180 L 68 195 L 56 195 L 56 182 L 54 140 L 52 100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            </svg>

            {/* Clickable Body Parts */}
            {bodyParts.map(part => {
              const soreSpot = soreSpots.find(s => s.bodyPartId === part.id)
              const isHovered = hoveredPart === part.id
              const isSelected = selectedPart === part.id

              return (
                <motion.button
                  key={part.id}
                  onClick={() => handleBodyPartClick(part.id)}
                  onMouseEnter={() => setHoveredPart(part.id)}
                  onMouseLeave={() => setHoveredPart(null)}
                  className={`absolute rounded-full transition-all ${
                    soreSpot 
                      ? `${getSeverityColor(soreSpot.severity)} opacity-70` 
                      : isHovered 
                        ? 'bg-shuttle-500/50' 
                        : 'bg-white/10 hover:bg-white/20'
                  } ${isSelected ? 'ring-2 ring-white' : ''}`}
                  style={{
                    left: `${part.position.x - part.size.width / 2}%`,
                    top: `${part.position.y - part.size.height / 2}%`,
                    width: `${part.size.width}%`,
                    height: `${part.size.height / 2}%`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={part.name}
                />
              )
            })}
          </div>

          {/* Hovered Part Info */}
          <AnimatePresence>
            {hoveredPart && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 text-center"
              >
                <div className="text-lg font-bold">
                  {bodyParts.find(p => p.id === hoveredPart)?.name}
                </div>
                <div className="text-sm text-white/50">Click to mark as sore</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Legend */}
          <div className="mt-6 flex justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-white/60">Mild</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-white/60">Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-white/60">Severe</span>
            </div>
          </div>

          {/* Current Sore Spots List */}
          {soreSpots.length > 0 && (
            <div className="mt-6 pt-4 border-t border-white/10">
              <h4 className="text-sm font-medium text-white/70 mb-3 flex items-center gap-2">
                <History className="w-4 h-4" />
                Current Sore Areas ({soreSpots.length})
              </h4>
              <div className="space-y-2">
                {soreSpots.map(spot => {
                  const part = bodyParts.find(p => p.id === spot.bodyPartId)
                  return (
                    <div 
                      key={spot.bodyPartId}
                      className={`flex items-center justify-between p-2 rounded-lg bg-white/5 cursor-pointer hover:bg-white/10 ${
                        selectedPart === spot.bodyPartId ? 'ring-1 ring-shuttle-400' : ''
                      }`}
                      onClick={() => setSelectedPart(spot.bodyPartId)}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(spot.severity)}`} />
                        <span>{part?.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/50">{spot.dateAdded}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSoreSpot(spot.bodyPartId)
                          }}
                          className="p-1 hover:bg-red-500/20 rounded transition-colors"
                        >
                          <X className="w-4 h-4 text-white/50 hover:text-red-400" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* Recovery Advice Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-6"
        >
          <AnimatePresence mode="wait">
            {showingSeverityFor ? (
              <motion.div
                key="severity"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-xl font-display font-bold mb-4">
                  How severe is the pain in your {bodyParts.find(p => p.id === showingSeverityFor)?.name.toLowerCase()}?
                </h3>
                <div className="space-y-3">
                  {[1, 2, 3].map(severity => (
                    <button
                      key={severity}
                      onClick={() => addSoreSpot(showingSeverityFor, severity as 1 | 2 | 3)}
                      className={`w-full p-4 rounded-xl flex items-center gap-4 transition-colors ${
                        severity === 1 ? 'bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/30' :
                        severity === 2 ? 'bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/30' :
                        'bg-red-500/20 hover:bg-red-500/30 border border-red-500/30'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full ${getSeverityColor(severity)}`} />
                      <div className="text-left">
                        <div className="font-bold">{getSeverityLabel(severity)}</div>
                        <div className="text-sm text-white/60">
                          {severity === 1 && 'Slight discomfort, can still play'}
                          {severity === 2 && 'Noticeable pain, affects performance'}
                          {severity === 3 && 'Significant pain, should rest'}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowingSeverityFor(null)}
                  className="mt-4 btn-secondary w-full"
                >
                  Cancel
                </button>
              </motion.div>
            ) : selectedPartData && selectedSoreSpot ? (
              <motion.div
                key="recovery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-display font-bold flex items-center gap-2">
                    Recovery: {selectedPartData.name}
                  </h3>
                  <div className={`px-3 py-1 rounded-full text-sm ${getSeverityColor(selectedSoreSpot.severity)} bg-opacity-30`}>
                    {getSeverityLabel(selectedSoreSpot.severity)}
                  </div>
                </div>

                {selectedPartData.warning && (
                  <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-xl flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-200">{selectedPartData.warning}</p>
                  </div>
                )}

                <div className="mb-4 p-3 bg-white/5 rounded-xl flex items-center gap-3">
                  <Clock className="w-5 h-5 text-white/50" />
                  <div>
                    <div className="text-sm text-white/50">Recommended Rest</div>
                    <div className="font-bold">{selectedPartData.restDays} days before playing</div>
                  </div>
                </div>

                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Recovery Tips
                </h4>

                <div className="space-y-3">
                  {selectedPartData.tips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-start gap-3">
                        {getIconComponent(tip.icon)}
                        <div className="flex-1">
                          <div className="font-medium flex items-center gap-2">
                            {tip.title}
                            {tip.duration && (
                              <span className="text-xs text-white/40 bg-white/10 px-2 py-0.5 rounded">
                                {tip.duration}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-white/60 mt-1">{tip.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button
                  onClick={() => removeSoreSpot(selectedPart!)}
                  className="mt-6 btn-secondary w-full flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Mark as Recovered
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                  <Activity className="w-10 h-10 text-white/20" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">No Area Selected</h3>
                <p className="text-white/50 max-w-sm mx-auto">
                  Click on a body part in the diagram to mark it as sore and get personalized recovery advice
                </p>

                <div className="mt-8 p-4 bg-white/5 rounded-xl text-left">
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <ArrowRight className="w-5 h-5 text-shuttle-400" />
                    Common Badminton Injuries
                  </h4>
                  <ul className="space-y-2 text-sm text-white/60">
                    <li>• Shoulder: Rotator cuff strain from smashes</li>
                    <li>• Elbow: Tennis elbow from repetitive swings</li>
                    <li>• Knee: Patellar tendinitis from lunging</li>
                    <li>• Ankle: Sprains from quick direction changes</li>
                    <li>• Lower Back: Strain from twisting movements</li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

