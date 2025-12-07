# 🏸 ShuttleHub - The Ultimate Badminton Companion

A comprehensive web application for badminton players featuring player cards, match organization, score tracking, and more!

## Features

### 1. 🎴 FIFA-Style Player Card Generator
Create and customize your own badminton player card with attributes like speed, power, defense, footwork, accuracy, and stamina. Share your profile link with friends!

### 2. 🎯 Racket String Visualizer
Visualize the sweet spot on your racket based on:
- Racket model selection
- String type
- String tension
See how different setups affect power, control, and durability.

### 3. 🔄 Match Mixer
Fair rotation system for group play:
- Support for 6+ players on one court
- Ensures everyone plays equal time
- Automatically mixes up team pairings
- Tracks games played per player

### 4. 💰 Bill Splitter
Easy cost sharing calculator for:
- Court booking fees
- Shuttlecock expenses
- Per-person breakdown
- Copy & share summary

### 5. 📊 Digital Score Tracker
Real-time match scoring:
- Game and set tracking
- Serving indicator
- Game/Match point alerts
- Best of 3 sets format

### 6. ⚡ Smash Speed Calculator
Calculate your theoretical maximum smash speed based on:
- Standing height
- Jump height
- Arm length
Compare with pro player records!

### 7. 🎯 Reaction Time Test
Test your reflexes with the shuttlecock reaction game:
- 5 attempts per test
- Average and best time tracking
- Pro-level benchmarking

### 8. 💕 Partner Finder
Connect with other players:
- Filter by skill level
- View player profiles
- Match and chat functionality
- Availability scheduling

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to the project directory
cd badminton-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```
badminton-app/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── player/[id]/page.tsx
├── components/
│   ├── PlayerCard.tsx
│   ├── RacketVisualizer.tsx
│   ├── MatchMixer.tsx
│   ├── BillSplitter.tsx
│   ├── ScoreTracker.tsx
│   ├── SmashCalculator.tsx
│   ├── ReactionTest.tsx
│   └── PartnerFinder.tsx
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## License

MIT License - feel free to use and modify for your own projects!

---

Built with ❤️ for badminton players worldwide

