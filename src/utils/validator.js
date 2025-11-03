// src/utils/validator.js
// Bu yerda ma'lumotlarni tekshirish uchun yordamchi funksiyalar joylashadi

export const isValidText = (text) => typeof text === 'string' && text.length > 0;
