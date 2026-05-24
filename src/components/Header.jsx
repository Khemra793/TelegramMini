import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 pt-5 pb-4 flex items-center justify-between px-2">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 shadow-soft flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8H9L12 2Z" fill="white" />
            <rect x="4" y="9" width="16" height="11" rx="2" fill="rgba(255,255,255,0.12)" />
          </svg>
        </div>
        <div>
          <div className="text-sm font-semibold">We Spa Investment Co.,Ltd</div>
          <div className="text-xs text-slate-500">សេវាប្រាក់កម្ភ / Pawn & Loan</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg hover:bg-slate-100 transition">
          <span className="text-sm">EN | ខ្មែរ</span>
        </button>
        <button className="p-2 rounded-lg hover:bg-slate-100 transition">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12h18" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </header>
  )
}
