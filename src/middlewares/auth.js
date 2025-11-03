// src/middlewares/auth.js
// Bu yerda autentifikatsiya middleware kodi joylashadi

export default async (ctx, next) => {
  // Hozircha auth ishlamaydi, keyinchalik qo‘shishingiz mumkin
  await next();
};
