
# Telegraf.js  Bot — Perfect Structure Template

![Telegraf](https://img.shields.io/badge/Telegraf-2CA7E0?style=for-the-badge&logo=telegram&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**[Dinmukhammad Yagafarov](https://github.com/yagafarov>)** 

---
## 📌 Loyihaning maqsadi

Bu loyiha — **perfect structure** (ideal arxitekturaga mos) asosida yozilgan simple echo bot.  
Bot foydalanuvchi yuborgan matnni **shu matn bilan javob** beradi va baʼzi buyruqlarni ( `/start`, `/help`, `/settings` ) qo‘llaydi.  
Loyiha kattaroq botlar uchun ham osongina kengaytirilishi mumkin — middleware, scenes, localization, services, DB modulalarga tayyor.

## 📂 Loyihaning tuzilishi
```
telegraf-bot/
│
├── src/
│   ├── index.js               # Kirish nuqtasi — botni ishga tushiradi
│   ├── bot.js                 # Telegraf instance, commands va handlerlarni bogʻlaydi
│   │
│   ├── config/
│   │   ├── env.js             # .env fayldan konfiguratsiyalarni yuklash
│   │   └── constants.js       # Oʻzgarmas (static) qiymatlar
│   │
│   ├── commands/              # Telegram bot komandalar (start, help, settings)
│   │   ├── start.js
│   │   ├── help.js
│   │   └── settings.js
│   │
│   ├── handlers/              # Xabar, callback, inline handlerlar
│   │   ├── messageHandler.js
│   │   ├── callbackHandler.js
│   │   └── inlineHandler.js
│   │
│   ├── middlewares/           # Middleware’lar (logger, auth, i18n)
│   │   ├── logger.js
│   │   ├── auth.js
│   │   └── i18n.js
│   │
│   ├── scenes/                # Dialog, wizard sahnalar
│   │   ├── registerScene.js
│   │   └── feedbackScene.js
│   │
│   ├── services/              # Biznes logika, API chaqirish, DB operatsiyalar
│   │   ├── userService.js
│   │   └── paymentService.js
│   │
│   ├── utils/                 # Kichik yordamchi funksiyalar
│   │   ├── formatter.js
│   │   ├── validator.js
│   │   └── errorHandler.js
│   │
│   ├── localization/          # Til fayllari (i18n)
│   │   ├── uz.json
│   │   ├── en.json
│   │   └── ru.json
│   │
│   ├── db/                    # Maʼlumotlar bazasi bilan ishlash
│   │   ├── connect.js
│   │   └── models/
│   │       └── userModel.js
│   │
│   └── scheduler/             # Cron vazifalar, avtomatik ishlar
│       └── dailyReport.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```
## ⚙️ O‘rnatish

1. Loyihani klonlang yoki nusxa oling:
   ```bash
   git clone <repo-url>
   cd telegraf-bot
   ```

2. Paketlarni o‘rnatish:
   ```bash
   npm install
   ```

3. `.env` faylni tahrirlab, bot tokenini qo‘shing:
   ```text
   BOT_TOKEN=1234567890:ABCDEF-your-bot-token
   ```

## 🚀 Ishga tushirish

### Oddiy holatda
```bash
npm start
```

### Ishlab chiqish holati (auto‑restart bilan)
```bash
npm run dev
```
> (Bu uchun `nodemon` devDependencies da bo‘lishi kerak)

## 🤖 Bot funksiyalari

- `/start` — botni salomlashadi va boshlang‘ich xabar yuboradi  
- `/help` — mavjud buyruqlar roʻyxatini taqdim etadi  
- `/settings` — sozlamalar bo‘yicha xabar (hozircha oddiy)  
- Har qanday matn — bot sizga aynan shuni qaytaradi (echo)  

## 🛠 Foydalanilgan texnologiyalar

- Node.js  
- Telegraf.js  
- dotenv  
- (nodemon — ishlab chiqish uchun)  

## 🧩 Strukturaning afzalliklari

- Har bir modul (commands, handlers, middlewares va h.k.) alohida papkada  
- Kengaytiriladigan kod tuzilmasi — yangi funksiyalar qo‘shish oson  
- Localization, services, DB, scheduler kabi modulalarga tayyor  
- Kodni tartibli va o‘qilishi oson holatda ushlab turish  

## 🔧 Qo‘shimcha maslahatlar

- `middlewares/auth.js` orqali foydalanuvchini tekshirish qo‘shing  
- `scenes/` orqali murakkab dialoglar (savollar, formalar) tuzing  
- `services/` modulida API chaqiruvlarni, DB so‘rovlarini markazlashtiring  
- Localization fayllarini kengaytiring va foydalanuvchi tilini avtomatik aniqlang  
- `scheduler/` yordamida avtomatik xabar yuborish, tozalash va hisobotlarni ishga tushiring  

## 📄 Litsenziya

MIT License
