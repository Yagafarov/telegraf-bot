// src/commands/help.js
// Bu buyruq foydalanuvchiga yordam berish uchun mo'ljallangan

export const helpCommand = async (ctx) => {
  await ctx.reply(`Mavjud buyruqlar:
  /start - Botni ishga tushurish
  /help - Yordam
  /settings - Sozlamalar
Foydalanuvchi yozgan matnni echo qiladi.`);
};
