# Telegram Bot Connection Guide

This guide shows how to connect the We Spa Investment mini app with a Telegram bot so users can click "Start" and load the mini app.

## Architecture

```
User sends /start to Telegram Bot
         ↓
Bot receives message and responds with "Open App" button
         ↓
User clicks button → Mini app loads in webview
         ↓
Mini app displays UI with user's Telegram data (name, ID, etc.)
         ↓
User interacts with app and sends data back to bot
         ↓
Bot receives and processes the data
```

## Quick Setup (5 minutes)

### 1. Create Telegram Bot

- Open Telegram and search for **@BotFather**
- Send `/newbot`
- Follow prompts to create a bot
- **Save the token** you receive (e.g., `123456:ABCDef...`)

### 2. Get Public HTTPS URL

Your mini app must be accessible publicly via HTTPS. Choose one:

**Option A: Local Development with ngrok (Easy)**
```bash
# Download ngrok from https://ngrok.com/download
# Or install via package manager:

# Windows (Chocolatey)
choco install ngrok

# Mac (Homebrew)
brew install ngrok

# Start your dev server
npm run dev

# In another terminal, expose it
ngrok http 5173
```

You'll get: `https://abc123d.ngrok.io` → Use this as your `MINI_APP_URL`

**Option B: Deploy to Production**
- Deploy to Vercel, Netlify, or your own server
- Get HTTPS URL (e.g., `https://my-app.vercel.app`)
- Use this as your `MINI_APP_URL`

### 3. Set Mini App URL in Bot

Create/update bot with menu button:

```bash
# Replace TOKEN and URL with your values
curl -X POST "https://api.telegram.org/botTOKEN/setChatMenuButton" \
  -H "Content-Type: application/json" \
  -d '{
    "menu_button": {
      "type": "web_app",
      "text": "💼 Open We Spa Investment",
      "web_app": {"url": "https://your-ngrok-or-prod-url.com"}
    }
  }'
```

Or use **@BotFather**:
- `/mybots` → Select your bot → Bot Settings → Menu Button → Web App
- Set URL to your HTTPS URL

### 4. Run the Bot Backend

```bash
# Install dependencies
npm install node-telegram-bot-api

# Set environment variables
set TELEGRAM_BOT_TOKEN=YOUR_TOKEN_HERE
set MINI_APP_URL=https://your-url.com

# Or edit bot.js and update TOKEN and MINI_APP_URL directly

# Start the bot
node bot.js
```

Output should show: `✅ Bot is running!`

### 5. Test in Telegram

1. Find your bot in Telegram (search by name or @username)
2. Send `/start`
3. Click the "Open We Spa Investment" button
4. The mini app loads with your user data!

## File Structure

```
TelegramMini/
├── src/
│   ├── hooks/
│   │   └── useTelegramWebApp.js    ← Telegram API hook
│   ├── components/
│   │   ├── ProfileCard.jsx          ← Shows user data from bot
│   │   └── ...
│   └── App.jsx                      ← Uses the hook
├── bot.js                           ← Telegram bot backend
└── README.md
```

## How It Works

### In the Mini App (React)

```javascript
// src/hooks/useTelegramWebApp.js
const { user, isReady, sendData } = useTelegramWebApp()

// user = {
//   id: 123456,
//   firstName: "John",
//   lastName: "Doe",
//   username: "johndoe",
//   ...
// }
```

When user interacts with app:

```javascript
sendData({
  action: 'pawn_inquiry',
  item: 'motorcycle',
  value: 5000
})
```

### In the Bot (Node.js)

```javascript
// bot.js
bot.on('web_app_data', (msg) => {
  const data = JSON.parse(msg.web_app_data.data)
  console.log('Received:', data)
  // Process pawn inquiry, send confirmation, etc.
})
```

## Environment Variables

Create a `.env` file (optional):

```bash
TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN_HERE
MINI_APP_URL=https://your-mini-app-url.com
```

Or set directly:

```bash
# Windows (PowerShell)
$env:TELEGRAM_BOT_TOKEN="YOUR_TOKEN"
$env:MINI_APP_URL="https://your-url.com"

# macOS/Linux
export TELEGRAM_BOT_TOKEN="YOUR_TOKEN"
export MINI_APP_URL="https://your-url.com"
```

## Testing Flow

1. **Browser Preview** (no Telegram)
   - `npm run dev`
   - Open `http://localhost:5173`
   - You'll see a note: "Telegram WebApp not available"
   - This is normal—the mini app still loads!

2. **Telegram Desktop/Web**
   - Start the bot: `node bot.js`
   - Start ngrok: `ngrok http 5173`
   - In Telegram, send `/start` to your bot
   - Click the button to open the mini app
   - You'll see your real Telegram user data!

3. **Telegram Mobile**
   - Same as above
   - The mini app is fully responsive for mobile

## Bot Commands Included

- `/start` - Opens the mini app with intro message
- `/help` - Shows available commands
- `/status` - Shows account balance and info
- `/rates` - Shows current interest rates

Add more commands in `bot.js` as needed!

## Security Notes

- Never share your bot token
- Verify user data in your backend before processing payments
- Use HTTPS for all mini app URLs
- Store sensitive data server-side, not in the mini app

## Troubleshooting

**Bot doesn't respond**
- Check token is correct
- Check bot has polling enabled
- Restart with `node bot.js`

**Mini app URL shows error**
- Verify HTTPS (not HTTP)
- Test URL in browser directly
- Check ngrok is running if using local tunnel

**User data not showing**
- Mini app only shows real data inside Telegram
- In browser, it shows a warning (this is correct)
- Use browser DevTools to see the user object logged

**Mini app closes after sending data**
- Check your bot is receiving the `web_app_data` event
- Don't call `close()` immediately after `sendData()`

## Next Steps

- Add database to store user data
- Implement pawn calculator
- Add payment processing
- Connect real backend API
- Deploy to production server

## Resources

- [Telegram WebApp API Docs](https://core.telegram.org/bots/webapps)
- [Bot API Reference](https://core.telegram.org/bots/api)
- [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api)

## Support

For issues:
1. Check the console for errors
2. Read error messages carefully
3. Verify tokens and URLs are correct
4. Test each component separately

