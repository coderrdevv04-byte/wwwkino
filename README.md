# Kino City Bot — Telegram Premium Dizayn va Obuna Tizimi

Ushbu bot **Kino City** loyihasi uchun yangilangan bo'lib, **faqat Telegram Premium stikerlari (`custom_emoji` / `icon_custom_emoji_id`)** va **Premium obuna ogohlantirishi** bilan ishlaydi.

---

## Yangi Xususiyatlar

1. **Premium obuna tugmasi**:
   - Majburiy obuna kanallari tugmalarining eng pastida (obunani tekshirish tugmasidan keyin) **«Premium obuna»** inline tugmasi qo'shildi.

2. **Kino kodi yuborilganda Premium tekshiruvi**:
   - Foydalanuvchi barcha kanallarga (asosiy va Majbur-2) obuna bo'lib kino kodini yuborganda, agar Premium obunasi bo'lmasa, **«Bu kinoni faqat Premium obunachilar yuklab olishi mumkin!»** ogohlantirishi va tariflar chiqadi:
     - **10 kunlik** = `5 000 uzs`
     - **30 kunlik** = `15 000 uzs`
     - **365 kunlik** = `25 000 uzs`

3. **Faqat Telegram Premium stikerlari**:
   - Barcha oddiy Unicode emojilar tugma matnlari, xabarlar va callback javoblaridan olib tashlandi.
   - Tugmalarda `icon_custom_emoji_id`, xabarlarda esa `<tg-emoji emoji-id="...">` ishlatiladi.
   - Agar bot akkauntida Telegram Premium / Fragment huquqi bo'lmasa, `setupCustomEmojiFallback` funksiyasi custom emoji atributlari va `<tg-emoji>` teglarini avtomatik olib tashlab, xabarni xatosiz yuboradi.

4. **Rangli Tugma Uslublari (`style`)**:
   - **`success`** (yashil) — Obunani tasdiqlash, "Ha" va 30 kunlik tarif tugmalari uchun;
   - **`danger`** (qizil) — Kanallarni o'chirish, "Yo'q" tugmalari uchun;
   - **`primary`** (ko'k / aksent) — Kanallarga o'tish, Premium obuna, kino havolasi va boshqa tugmalar uchun.

---

## Environment o'zgaruvchilari (`.env`)

```env
BOT_TOKEN=your_bot_token
MONGO_URI=your_mongodb_uri
ADMIN_ID=your_telegram_id

# Ixtiyoriy: Premium sotib olish uchun bog'lanish havolasi yoki admin username
ADMIN_USERNAME=@your_admin_username
# yoki
PREMIUM_LINK=https://t.me/your_admin_username

# Telegram Premium Custom Emoji Sticker ID lari
EMOJI_STATS=5368324170671202286
EMOJI_BROADCAST=5368324170671202286
EMOJI_ADD_CH=5368324170671202286
EMOJI_MANAGE_CH=5310169226856644648
EMOJI_LINK=5368324170671202286
EMOJI_CHECK=5285430309720966085
EMOJI_DELETE=5310169226856644648
EMOJI_YES=5285430309720966085
EMOJI_NO=5310169226856644648
EMOJI_CHANNEL=5368324170671202286
EMOJI_MOVIE=5368324170671202286
EMOJI_POST=5368324170671202286
EMOJI_FORWARD=5368324170671202286
EMOJI_PREMIUM=5285430309720966085
EMOJI_WARNING=5310169226856644648
```
