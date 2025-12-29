require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

console.log('🤖 Bot is running...');

// Dynamic command handler
const commandFiles = fs.readdirSync('./commands');

bot.onText(/^\/(\w+)/, (msg, match) => {
  const command = match[1];
  const cmdFile = commandFiles.find((file) => file === `${command}.js`);

  if (cmdFile) {
    require(`./commands/${cmdFile}`)(bot, msg);
  } else {
    bot.sendMessage(msg.chat.id, '❓ Unknown command. Type /help.');
  }
});

bot.on('message', async (msg) => {
  const text = msg.text.toLowerCase();
  const chatId = msg.chat.id;

  if (text.includes('news about')) {
    const slug = text.split('news about')[1].trim();
    const newsCommand = require('./commands/news.js').default;
    msg.text = `/news ${slug}`;
    return newsCommand(bot, msg);
  }

  if (text.includes('info about')) {
    const slug = text.split('latest info')[1].trim();
    const infoCommand = require('./commands/info.js').default;
    msg.text = `/info ${slug}`;
    return infoCommand(bot, msg);
  }

  if (!text.startsWith('/')) {
    bot.sendMessage(chatId, `You said: "${msg.text}"`);
  }
});
