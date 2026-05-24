import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Load dev Telegram mock automatically when running on localhost
if (typeof window !== 'undefined') {
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1' || host === '') {
    import('./devTelegramMock')
      .then(() => console.log('Loaded dev Telegram mock'))
      .catch(() => {})
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
