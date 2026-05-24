import React, { useState, useEffect } from 'react'

const slides = [
  {
    title: 'Motorbike Pawn',
    desc: 'Quick cash for your motorcycle. Get approved in minutes.',
    icon: '🏍️'
  },
  {
    title: 'Car Loan',
    desc: 'Pawn your car and get instant funds. Flexible terms available.',
    icon: '🚗'
  },
  {
    title: 'Gold Pawn',
    desc: 'Secure gold pawn service with competitive rates. 0.5% discount this month!',
    icon: '💎'
  },
  {
    title: 'Phone & Electronics',
    desc: 'Fast pawn service for latest gadgets. Trusted by thousands.',
    icon: '📱'
  }
]

export default function Hero() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length)
    }, 4000) // rotate every 4 seconds
    return () => clearInterval(timer)
  }, [])

  const current = slides[slide]

  return (
    <section className="mt-16 mb-4">
      <div className="relative overflow-hidden rounded-xl p-4 text-white" style={{background: 'linear-gradient(135deg,#0f6ed4 0%,#2aa3ff 100%)'}}>  
        <div className="absolute -right-6 -top-6 opacity-20">
          <svg width="180" height="180" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="white"/></svg>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="inline-block text-3xl mb-2">{current.icon}</div>
            <h2 className="text-lg font-semibold">{current.title}</h2>
            <p className="text-sm opacity-90 mt-1">{current.desc}</p>
            <div className="mt-4 flex gap-2">
              <button className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-lg shadow hover:scale-[1.02] transition">Learn More</button>
              <button className="bg-white/20 text-white font-semibold px-3 py-2 rounded-lg hover:bg-white/30 transition">Skip</button>
            </div>
          </div>
            <div className="w-28 h-28 bg-white/20 rounded-lg flex flex-col items-center justify-center">
              <div className="text-5xl mb-1">{current.icon}</div>
              <div className="flex gap-1 mt-2">
                {slides.map((_, i) => (
                  <div key={i} className={`h-1 rounded-full transition ${i === slide ? 'bg-white w-4' : 'bg-white/40 w-2'}`}></div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
