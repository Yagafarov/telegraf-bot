// src/index.js
// Botni ishga tushirish kodi shu yerda joylashadi

import { bot } from './bot.js';

bot.launch()
  .then(() => console.log('🤖 Bot ishga tushdi!'))
  .catch(err => console.error('❌ Xatolik:', err));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
