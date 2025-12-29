import { get } from 'axios';

export default async (bot, msg) => {
  const chatId = msg.chat.id;
  const args = msg.text.split(' ').slice(1);
  const slug = args.join(' ') || 'bitcoin';

  const url = `http://139.177.200.82:8000/api/crypto/v1/chart/historical?slug=${slug}&interval=12h&count=100&currency_code=USD`;

  try {
    const res = await get(url, {
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0YTFlNGFlNy01YzA5LTRkZjgtOWE5NS05NWI3NTIwNzY3ZTAiLCJleHAiOjE3NTIxNDk4MTJ9.Fo9XNxBmo55vz4vPqi9xiv8JqoCizC6KptuZX4T2eaE',
      },
    });

    const coin_info = res.data.result;

    let message = `🗞 check out the info about ${slug} \n\n`;
    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    await bot.sendMessage(chatId, `Name: ${coin_info.name}`, {
      parse_mode: 'Markdown',
    });
    await bot.sendMessage(chatId, `Symbol: ${coin_info.symbol}`, {
      parse_mode: 'Markdown',
    });
    await bot.sendPhoto(chatId, coin_info.logo, {
      parse_mode: 'Markdown',
    });
    await bot.sendMessage(chatId, `Price: ${coin_info.price}`, {
      parse_mode: 'Markdown',
    });
    await bot.sendMessage(chatId, `Volumn (24hr): ${coin_info.vol_24h}`, {
      parse_mode: 'Markdown',
    });
    await bot.sendMessage(
      chatId,
      `Percent change (1hr): ${coin_info.percent_change_1h}`,
      {
        parse_mode: 'Markdown',
      }
    );
  } catch (error) {
    console.error(error.message);
    bot.sendMessage(
      chatId,
      '⚠️ Failed to fetch coin info. Please try again later.'
    );
  }
};
