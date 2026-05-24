# We Spa Investment - Telegram Mini App (UI Prototype)

Mobile-first React + Tailwind UI prototype for a Telegram Mini App called We Spa Investment.

## Quick Start

### 1. Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in a mobile-sized browser.

### 2. Connect with Telegram Bot (Optional)

To make this work with a real Telegram bot:

1. **Get a bot token** from [@BotFather](https://t.me/botfather)
2. **Expose your dev server** with ngrok: `ngrok http 5173`
3. **Run the bot backend**: 

```bash
npm install node-telegram-bot-api
set TELEGRAM_BOT_TOKEN=YOUR_TOKEN_HERE
set MINI_APP_URL=https://your-ngrok-url.com
node bot.js
```

4. **Open Telegram**, find your bot, send `/start` and click the button!

See [TELEGRAM_BOT_SETUP.md](TELEGRAM_BOT_SETUP.md) for detailed instructions.

## Features

✅ Sticky header with auto-rotating hero carousel  
✅ User profile card (displays Telegram user data when connected)  
✅ Service grid menu  
✅ Promotion banner  
✅ Bottom navigation  
✅ Responsive mobile design  
✅ Telegram WebApp API integrated  

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Vitest + @testing-library/react
- Node.js Telegram Bot API

## Testing

```bash
npm test           # Run tests once
npm run test:watch # Watch mode
```

## Build & Deploy

```bash
npm run build   # Create optimized build
npm run preview # Preview production build
```

Deploy `dist/` folder to:
- Vercel, Netlify, GitHub Pages
- Your own server (must be HTTPS for Telegram)

## Files & Hooks

- `src/App.jsx` - Main app with Telegram integration
- `src/hooks/useTelegramWebApp.js` - Hook to access Telegram API
- `src/components/` - UI components
- `bot.js` - Telegram bot backend (run separately)

## Notes

- The app works in any browser without Telegram (shows demo data)
- Real Telegram user data loads when opened from Telegram
- ProfileCard shows actual user name/avatar when connected
- All components are responsive and mobile-optimized

