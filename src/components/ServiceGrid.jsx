import React from 'react'

const services = [
  {name: 'Loan Calculator', icon: 'calc'},
  {name: 'Interest Rate', icon: 'percent'},
  {name: 'Payment Schedule', icon: 'calendar'},
  {name: 'Branch Locations', icon: 'map'},
  {name: 'Pawn Services', icon: 'pawn'},
  {name: 'Customer Support', icon: 'support'},
  {name: 'Notifications', icon: 'bell'},
  {name: 'Promotions', icon: 'tag'}
]

function Icon({name}){
  const common = 'w-6 h-6'
  switch(name){
    case 'calc': return <svg className={common} viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="#0f172a" strokeWidth="1.2"/><circle cx="8.5" cy="7.5" r="1" fill="#0f172a"/><rect x="7" y="12" width="10" height="2" rx="1" fill="#0f172a"/></svg>
    case 'percent': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M19 5L5 19" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round"/><circle cx="6" cy="6" r="2" stroke="#0f172a" strokeWidth="1.4"/><circle cx="18" cy="18" r="2" stroke="#0f172a" strokeWidth="1.4"/></svg>
    case 'calendar': return <svg className={common} viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="#0f172a" strokeWidth="1.4"/><path d="M16 3v4M8 3v4" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round"/></svg>
    case 'map': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M3 6l7-3 7 3 7-3v14l-7 3-7-3-7 3V6z" stroke="#0f172a" strokeWidth="1.2" strokeLinejoin="round"/></svg>
    case 'pawn': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M12 2l3 6H9l3-6z" fill="#0f172a"/><path d="M6 8v10a2 2 0 0 0 2 2h8" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'support': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 0 0-10 10v3a3 3 0 0 0 3 3h3" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 9a3 3 0 1 1-6 0" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'bell': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14V11a6 6 0 1 0-12 0v3a2 2 0 0 1-0.6 1.4L4 17h11z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'tag': return <svg className={common} viewBox="0 0 24 24" fill="none"><path d="M20.59 13.41L11 3.83A2 2 0 0 0 9.59 3H5a2 2 0 0 0-2 2v4.59A2 2 0 0 0 3.83 11l9.59 9.59a2 2 0 0 0 2.83 0l1.34-1.34a2 2 0 0 0 0-2.83z" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>
    default: return null
  }
}

export default function ServiceGrid(){
  return (
    <section className="mt-5">
      <div className="grid grid-cols-4 gap-3">
        {services.map((s) => (
          <button key={s.name} className="bg-white rounded-xl p-3 flex flex-col items-center gap-2 shadow hover:scale-105 transition">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-white flex items-center justify-center text-blue-700">
              <Icon name={s.icon} />
            </div>
            <div className="text-xs text-center text-slate-700">{s.name}</div>
          </button>
        ))}
      </div>
    </section>
  )
}
