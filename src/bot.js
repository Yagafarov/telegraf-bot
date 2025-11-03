// src/bot.js
// Bot konfiguratsiyasi va asosiy funksiyalarini shu yerda joylashtiramiz


import { Telegraf } from 'telegraf';
import { BOT_TOKEN } from './config/env.js';
import { startCommand } from './commands/start.js';
import { helpCommand } from './commands/help.js';
import { settingsCommand } from './commands/settings.js';
import logger from './middlewares/logger.js';
import messageHandler from './handlers/messageHandler.js';

export const bot = new Telegraf(BOT_TOKEN);

// Middleware
bot.use(logger);

// Commands
bot.command('start', startCommand);
bot.command('help', helpCommand);
bot.command('settings', settingsCommand);

// Message handler
bot.on('text', messageHandler);
