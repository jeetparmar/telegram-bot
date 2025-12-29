module.exports = (bot, msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    '👋 Welcome! I am your helpful Telegram bot created by jeet singh parmar.\nType /help to see what I can do.'
  );
};
