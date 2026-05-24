import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProfileCard from './components/ProfileCard'
import ServiceGrid from './components/ServiceGrid'
import Promotion from './components/Promotion'
import BottomNav from './components/BottomNav'
import { useTelegramWebApp } from './hooks/useTelegramWebApp'

export default function App() {
  const { user, isReady, error } = useTelegramWebApp()

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800 antialiased">
      <Header />
      <div className="max-w-xl mx-auto min-h-screen pb-24">
        <main className="px-4">
          {error && (
            <div className="mt-3 p-3 bg-amber-100 text-amber-800 rounded-lg text-sm">
              Note: {error}. This is normal in browser preview. Use Telegram to see full functionality.
            </div>
          )}
          {isReady && user && (
            <div className="mt-2 text-xs text-slate-500 text-center">
              ✓ Connected as {user.firstName}
            </div>
          )}
          <Hero />
          <ProfileCard user={user} isReady={isReady} />
          <ServiceGrid />
          <Promotion />
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
