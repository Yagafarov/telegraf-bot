// src/middlewares/logger.js
// Bu yerda logger middleware kodi joylashadi

export default async (ctx, next) => {
  const user = ctx.from?.username || ctx.from?.first_name || 'Noma’lum foydalanuvchi';
  const text = ctx.message?.text || '';
  console.log(`📨 [${user}]: ${text}`);
  await next();
};
