// src/config/env.js
// Environment o'zgaruvchilari uchun fayl
// Bu yerda .env faylidan o'zgaruvchilarni yuklaymiz

import dotenv from 'dotenv';
dotenv.config();

export const BOT_TOKEN = process.env.BOT_TOKEN;
