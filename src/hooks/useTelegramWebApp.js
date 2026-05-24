import { useEffect, useState } from 'react'

/**
 * Hook to safely initialize and use Telegram WebApp API
 * Returns user data, methods to send data, and readiness status
 */
export function useTelegramWebApp() {
  const [user, setUser] = useState(null)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      // Check if Telegram WebApp is available
      if (!window.Telegram?.WebApp) {
        setError('Telegram WebApp not available')
        return
      }

      const tg = window.Telegram.WebApp

      // Initialize the app
      tg.ready()
      tg.expand()

      // Hide the main button by default
      tg.MainButton.hide()

      // Extract user data from initData (URL-safe base64 encoded)
      const userData = tg.initDataUnsafe?.user
      
      if (userData) {
        setUser({
          id: userData.id,
          firstName: userData.first_name,
          lastName: userData.last_name || '',
          username: userData.username || '',
          photoUrl: userData.photo_url || '',
          isBot: userData.is_bot || false,
          isPremium: userData.is_premium || false
        })
      }

      setIsReady(true)
    } catch (err) {
      setError(err.message)
      console.error('Telegram WebApp init error:', err)
    }
  }, [])

  // Send data back to bot
  const sendData = (data) => {
    if (window.Telegram?.WebApp) {
      try {
        window.Telegram.WebApp.sendData(JSON.stringify(data))
      } catch (err) {
        console.error('Error sending data to bot:', err)
      }
    }
  }

  // Close mini app
  const close = () => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.close()
    }
  }

  // Show main button
  const showMainButton = (text, callback) => {
    if (window.Telegram?.WebApp) {
      const btn = window.Telegram.WebApp.MainButton
      btn.text = text
      btn.show()
      btn.onClick(callback)
    }
  }

  return {
    user,
    isReady,
    error,
    sendData,
    close,
    showMainButton,
    webApp: window.Telegram?.WebApp
  }
}
