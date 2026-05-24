import React from 'react'

export default function Promotion(){
  return (
    <section className="mt-5">
      <div className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl p-4 text-slate-900 shadow-soft flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">Interest Discount 0.5% / month</div>
          <div className="text-xs mt-1">Limited time offer on Gold pawn service</div>
        </div>
        <div className="w-20 h-20 bg-white/30 rounded-lg flex items-center justify-center">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none"><path d="M12 1v22M5 7h14" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
    </section>
  )
}
