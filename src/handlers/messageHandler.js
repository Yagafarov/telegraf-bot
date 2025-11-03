// src/handlers/messageHandler.js
// Bu yerda foydalanuvchidan kelgan matnli xabarlarni qayta ishlash kodi joylashadi

export default async (ctx) => {
  await ctx.reply(`Siz yozdingiz: ${ctx.message.text}`);
};
