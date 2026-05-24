import React from 'react'

const items = [
  {name: 'Home', icon: 'home'},
  {name: 'History', icon: 'history'},
  {name: 'Support', icon: 'chat'},
  {name: 'Location', icon: 'map'},
  {name: 'Account', icon: 'user'}
]

function Icon({name}){
  const common = 'w-5 h-5'
  switch(name){
    case 'home': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M3 11.5L12 4l9 7.5" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 21V12h14v9" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'history': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 9-9" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 7v5l3 2" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'chat': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'map': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M9 20l-5-2V6l5 2 6-3 5 2v10l-5-2-6 3z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'user': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="7" r="4" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    default: return null
  }
}

export default function BottomNav(){
  return (
    <nav className="fixed bottom-4 left-0 right-0 flex justify-center pointer-events-auto">
      <div className="w-full max-w-xl px-4">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow p-2 flex justify-between items-center">
          {items.map(i=> (
            <button key={i.name} className="flex flex-col items-center gap-1 px-2 py-1 text-xs text-slate-700 hover:text-blue-600 transition">
              <Icon name={i.icon} />
              <span className="text-[10px]">{i.name}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
