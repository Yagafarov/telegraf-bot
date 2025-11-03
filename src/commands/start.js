// src/commands/start.js
// Bu buyruq foydalanuvchini salomlashish uchun mo'ljallangan

import { WELCOME_MESSAGE } from '../config/constants.js';

export const startCommand = async (ctx) => {
  await ctx.reply(`${WELCOME_MESSAGE}\n/start, /help yoki /settings ni sinab ko‘ring.`);
};
