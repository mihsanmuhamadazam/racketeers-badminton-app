import type { Metadata } from 'next'
import DashboardLayout from '@/components/DashboardLayout'
import './globals.css'

export const metadata: Metadata = {
  title: 'Racketeers - The Ultimate Badminton Companion',
  description: 'Player cards, match organizer, score tracker, and more for badminton enthusiasts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </body>
    </html>
  )
}
