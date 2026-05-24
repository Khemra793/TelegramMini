import React from 'react'

export default function ProfileCard({ user, isReady }){
  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : 'Sophea Chan'
  const initials = user 
    ? (user.firstName[0] + (user.lastName?.[0] || '')).toUpperCase()
    : 'SC'

  return (
    <section className="mt-4">
      <div className="bg-white rounded-xl shadow-soft p-4 flex items-center gap-4">
        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500 to-blue-300 flex items-center justify-center text-white font-bold text-lg">{initials}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{displayName}</div>
              <div className="text-xs text-slate-500">Member • VIP {isReady && user && '✓'}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">Points</div>
              <div className="text-blue-600 font-bold">1,420</div>
            </div>
          </div>
          <div className="mt-3 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl p-3 shadow">
            <div className="text-xs opacity-90">Balance</div>
            <div className="text-lg font-bold">$1,250.00</div>
          </div>
        </div>
      </div>
    </section>
  )
}
