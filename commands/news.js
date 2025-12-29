import { get } from 'axios';

export default async (bot, msg) => {
  const chatId = msg.chat.id;
  const args = msg.text.split(' ').slice(1);
  const slug = args.join(' ') || 'bitcoin';

  const url = `http://139.177.200.82:8000/api/crypto/v1/news?slug=${encodeURIComponent(
    slug
  )}&page=1&limit=5`;

  try {
    const res = await get(url, {
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0YTFlNGFlNy01YzA5LTRkZjgtOWE5NS05NWI3NTIwNzY3ZTAiLCJleHAiOjE3NTIxNDk4MTJ9.Fo9XNxBmo55vz4vPqi9xiv8JqoCizC6KptuZX4T2eaE',
      },
    });

    const articles = res.data.results;

    if (!articles || articles.length === 0) {
      return bot.sendMessage(chatId, `📰 No news found for "${slug}".`);
    }

    const seen = new Set();

    const uniqueArticles = articles.filter((a) => {
      const key = `${a.title}_${a.source_url}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    let message = `🗞 check out the latest ${slug} news\n\n`;

    for (let i = 0; i < Math.min(5, uniqueArticles.length); i++) {
      const a = uniqueArticles[i];
      const caption = `*${a.title}*\n[Read more](${a.source_url})\n_${a.posted_at_readable}_`;

      if (a.media_url) {
        await bot.sendPhoto(chatId, a.media_url, {
          parse_mode: 'Markdown',
        });
      } else {
        await bot.sendMessage(chatId, caption, { parse_mode: 'Markdown' });
      }
    }

    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
  } catch (error) {
    console.error(error.message);
    bot.sendMessage(chatId, '⚠️ Failed to fetch news. Please try again later.');
  }
};
