module.exports = (bot, msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    `📋 Commands:
  /start - Start the bot
  /help - Show this help menu
  /news - Get the latest news
  /info - Get the latest info
  `
  );
};
