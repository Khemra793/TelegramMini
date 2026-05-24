/**
 * We Spa Investment - Telegram Mini App Bot Backend
 * 
 * This bot handles /start command and sends a button to open the mini app.
 * 
 * Setup:
 * 1. Get bot token from @BotFather
 * 2. Set MINI_APP_URL environment variable or update below
 * 3. npm install node-telegram-bot-api
 * 4. node bot.js
 */

const TelegramBot = require('node-telegram-bot-api');

// Configuration
const TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8995433984:AAHE6gj2ekubdRNdXTl8VHZCddp7fw2q8Yc';
const MINI_APP_URL = process.env.MINI_APP_URL || 'https://6a12a393d4281ae356aa1888--coruscating-liger-bd8517.netlify.app/';

function buildOpenAppKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: '💼 Open We Spa Investment',
          web_app: { url: MINI_APP_URL }
        }
      ]
    ]
  };
}

function buildStartMessage(userName) {
  return [
    `👋 Welcome to We Spa Investment, ${userName}!`,
    '',
    `🔗 Current mini app URL: ${MINI_APP_URL}`,
    '',
    '💰 Quick pawn and loan services:',
    '• 🏍️ Motorbike pawn',
    '• 🚗 Car loans',
    '• 💎 Gold pawn',
    '• 📱 Phone pawn',
    '',
    'Tap the button below to open the latest app link.'
  ].join('\n');
}

console.log('Starting We Spa Investment Bot...');
console.log('Mini App URL:', MINI_APP_URL);

// Create bot instance with polling
const bot = new TelegramBot(TOKEN, { polling: true });

// Handle /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const userName = msg.from.first_name || 'User';

  console.log(`[${new Date().toISOString()}] /start from ${userName} (ID: ${msg.from.id})`);

  bot.sendMessage(
    chatId,
    buildStartMessage(userName),
    {
      reply_markup: buildOpenAppKeyboard()
    }
  );
});

// Handle /refresh command to resend the current mini app link
bot.onText(/\/refresh/, (msg) => {
  const chatId = msg.chat.id;
  const userName = msg.from.first_name || 'User';

  bot.sendMessage(
    chatId,
    `🔄 Refreshed link for ${userName}. The bot is now sending the latest mini app URL.`,
    {
      reply_markup: buildOpenAppKeyboard()
    }
  );
});

// Handle data sent from mini app
bot.on('web_app_data', (msg) => {
  const chatId = msg.chat.id;
  const data = msg.web_app_data;

  console.log(`[${new Date().toISOString()}] Web App Data from ${msg.from.first_name}:`, data.data);

  try {
    const parsedData = JSON.parse(data.data);
    
    // Example responses based on action
    let response = '';
    if (parsedData.action === 'pawn_inquiry') {
      response = `✅ Pawn inquiry received!\n\nItem: ${parsedData.item}\nEstimated value: $${parsedData.value}\n\nOur team will contact you shortly.`;
    } else if (parsedData.action === 'loan_apply') {
      response = `✅ Loan application submitted!\n\nAmount: $${parsedData.amount}\nTerm: ${parsedData.term} months\n\nPlease wait for our response.`;
    } else {
      response = `✅ Request received!\n\nData: ${JSON.stringify(parsedData, null, 2)}`;
    }

    bot.sendMessage(chatId, response);
  } catch (e) {
    console.error('Error parsing web app data:', e);
    bot.sendMessage(chatId, '❌ Error processing request. Please try again.');
  }
});

// Handle /help command
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(
    chatId,
    `📖 Help & Information\n\n` +
    `Commands:\n` +
    `/start - Open the app\n` +
    `/help - Show this help\n` +
    `/status - Check your balance\n` +
    `/rates - View current rates\n\n` +
    `Or open the mini app to access all services!`,
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: 'Open App',
              web_app: { url: MINI_APP_URL }
            }
          ],
          [
            { text: 'Website', url: 'https://example.com' },
            { text: 'Support', url: 'https://t.me/support' }
          ]
        ]
      }
    }
  );
});

// Handle /status command
bot.onText(/\/status/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, `💳 Your Account Status\n\n✅ Member since: Jan 2024\n💰 Available balance: $1,250\n📊 Total pawned items: 3\n⭐ VIP Member\n\nOpen the app for more details!`);
});

// Handle /rates command
bot.onText(/\/rates/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    `📈 Current Interest Rates\n\n` +
    `🏍️ Motorbike: 1.5% per month\n` +
    `🚗 Car: 1.2% per month\n` +
    `💎 Gold: 0.5% per month (Special Offer!)\n` +
    `📱 Phone: 2.0% per month\n\n` +
    `✨ Limited time: 0.5% discount on all services!`
  );
});

// Handle any other message
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  if (msg.text && !msg.text.startsWith('/')) {
    bot.sendMessage(
      chatId,
      `👋 Hi! Send /start or /refresh to open the latest We Spa Investment app, or /help for commands.`,
      {
        reply_markup: buildOpenAppKeyboard()
      }
    );
  }
});

// Error handling
bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});

console.log('✅ Bot is running! Send /start to the bot to test.');
console.log('Press Ctrl+C to stop.');
