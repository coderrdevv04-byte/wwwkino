const { Markup } = require('telegraf');

/**
 * KINO CITY | TELEGRAM PREMIUM DIZAYN VA STIKERLAR TIZIMI
 *
 * Telegram Bot API 9.4+ versiyasida tugmalarga Telegram Premium stiker-emojilarni (custom emoji)
 * 'icon_custom_emoji_id' parametri orqali, xabar matnlariga esa '<tg-emoji emoji-id="...">' tegi
 * orqali biriktirish imkoniyati mavjud.
 * Oddiy Unicode emojilar olib tashlangan — faqat Telegram Premium stikerlari ishlatiladi.
 */

// 1. Telegram Premium Custom Emoji Sticker ID'lari
// .env orqali yoki shu yerda o'zingizning maxsus Premium stiker ID laringiz bilan almashtirishingiz mumkin.
const CUSTOM_EMOJIS = {
    STATS: process.env.EMOJI_STATS || "5368324170671202286",
    BROADCAST: process.env.EMOJI_BROADCAST || "5368324170671202286",
    ADD_CH: process.env.EMOJI_ADD_CH || "5368324170671202286",
    MANAGE_CH: process.env.EMOJI_MANAGE_CH || "5310169226856644648",
    LINK: process.env.EMOJI_LINK || "5368324170671202286",
    CHECK: process.env.EMOJI_CHECK || "5285430309720966085",
    DELETE: process.env.EMOJI_DELETE || "5310169226856644648",
    YES: process.env.EMOJI_YES || "5285430309720966085",
    NO: process.env.EMOJI_NO || "5310169226856644648",
    CHANNEL: process.env.EMOJI_CHANNEL || "5368324170671202286",
    MOVIE: process.env.EMOJI_MOVIE || "5368324170671202286",
    POST: process.env.EMOJI_POST || "5368324170671202286",
    FORWARD: process.env.EMOJI_FORWARD || "5368324170671202286",
    PREMIUM: process.env.EMOJI_PREMIUM || "5285430309720966085",
    WARNING: process.env.EMOJI_WARNING || "5310169226856644648"
};

// 2. Premium obuna tariflari
const PREMIUM_PLANS = {
    '10': { id: '10', days: 10, label: '10 kunlik', price: '5 000 uzs', amount: 5000 },
    '30': { id: '30', days: 30, label: '30 kunlik', price: '15 000 uzs', amount: 15000 },
    '365': { id: '365', days: 365, label: '365 kunlik', price: '25 000 uzs', amount: 25000 }
};

// 3. Barcha tugmalar matnlari (oddiy emojilarsiz, faqat Premium icon_custom_emoji_id bilan)
const BUTTONS = {
    // Admin Reply Keyboard
    STATS: 'Statistika',
    BROADCAST: 'Xabar yuborish',
    ADD_CH: "Kanal qo'shish",
    MANAGE_CH: "Kanallarni boshqarish",
    ADD_CH2: "Majbur-2 qo'shish",
    MANAGE_CH2: "Majbur-2 boshqarish",
    MANDATORY_LINK: "Majburiy Link",
    GRANT_PREMIUM: "Premium berish",

    // Inline tugmalar
    CHECK_SUB: "Obunani tekshirish",
    PREMIUM_SUB: "Premium obuna",
    PREMIUM_10: "10 kunlik — 5 000 uzs",
    PREMIUM_30: "30 kunlik — 15 000 uzs",
    PREMIUM_365: "365 kunlik — 25 000 uzs",
    PREMIUM_CONTACT: "Admin bilan bog'lanish",
    BACK: "Orqaga",
    DELETE_CH: "Kanalni o'chirish",
    MSG_SIMPLE: "Oddiy xabar (Post)",
    MSG_FORWARD: "Forward (Uzatish)",
    BTN_YES: "Ha, tugma qo'shish",
    BTN_NO: "Yo'q, tugmasiz",
    WATCH_MOVIE: "Kinoni tomosha qilish",
    REVOKE_PREMIUM: "Premiumni olib tashlash"
};

let textCustomEmojiSupported = process.env.ENABLE_CUSTOM_EMOJI !== 'false';
let buttonCustomEmojiSupported = process.env.ENABLE_CUSTOM_EMOJI !== 'false';

// HTML xabarlar uchun Telegram Premium custom emoji tegi yasash
// Eslatma: Telegram Bot API spetsifikatsiyasiga ko'ra <tg-emoji> ichida o'sha stikerning
// haqiqiy alt emojisi bo'lishi kerak; ruxsat bo'lsa Telegram uni animatsiyali Premium stiker qilib ko'rsatadi.
function pe(key, alt = '👍') {
    if (!textCustomEmojiSupported) return '';
    const id = CUSTOM_EMOJIS[key];
    if (!id) return '';
    return `<tg-emoji emoji-id="${id}">${alt}</tg-emoji>`;
}

// Helper: Inline tugma yasash (Telegram Premium stiker va style bilan)
function createInlineButton(text, callback_data, options = {}) {
    const btn = { text, callback_data };
    if (buttonCustomEmojiSupported && options.icon_custom_emoji_id) {
        btn.icon_custom_emoji_id = String(options.icon_custom_emoji_id);
    }
    if (options.style) {
        btn.style = options.style;
    }
    return btn;
}

// Helper: URL tugma yasash
function createUrlButton(text, url, options = {}) {
    const btn = { text, url };
    if (buttonCustomEmojiSupported && options.icon_custom_emoji_id) {
        btn.icon_custom_emoji_id = String(options.icon_custom_emoji_id);
    }
    if (options.style) {
        btn.style = options.style;
    }
    return btn;
}

// Helper: Reply Keyboard tugmasi
function createKeyboardButton(text, options = {}) {
    const btn = { text };
    if (buttonCustomEmojiSupported && options.icon_custom_emoji_id) {
        btn.icon_custom_emoji_id = String(options.icon_custom_emoji_id);
    }
    return btn;
}

// 1. Admin Asosiy Menyusi (Reply Keyboard)
function getAdminKeyboard() {
    return Markup.keyboard([
        [
            createKeyboardButton(BUTTONS.STATS, { icon_custom_emoji_id: CUSTOM_EMOJIS.STATS }),
            createKeyboardButton(BUTTONS.BROADCAST, { icon_custom_emoji_id: CUSTOM_EMOJIS.BROADCAST })
        ],
        [
            createKeyboardButton(BUTTONS.ADD_CH, { icon_custom_emoji_id: CUSTOM_EMOJIS.ADD_CH }),
            createKeyboardButton(BUTTONS.MANAGE_CH, { icon_custom_emoji_id: CUSTOM_EMOJIS.MANAGE_CH })
        ],
        [
            createKeyboardButton(BUTTONS.ADD_CH2, { icon_custom_emoji_id: CUSTOM_EMOJIS.ADD_CH }),
            createKeyboardButton(BUTTONS.MANAGE_CH2, { icon_custom_emoji_id: CUSTOM_EMOJIS.MANAGE_CH })
        ],
        [
            createKeyboardButton(BUTTONS.MANDATORY_LINK, { icon_custom_emoji_id: CUSTOM_EMOJIS.LINK }),
            createKeyboardButton(BUTTONS.GRANT_PREMIUM, { icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM })
        ]
    ]).resize();
}

// 2. Kanallarga obuna bo'lish klaviaturasi (Inline Keyboard)
// Eng pastida (Majburiy-1 va Majbur-2 da ham) "Premium obuna" tugmasi mavjud
function getSubscriptionKeyboard(channels, callbackData = 'check_sub', phase = 1) {
    const rows = channels.map((ch, idx) => {
        const title = `${idx + 1}-Kanal: ${ch.name}`;
        return [
            createUrlButton(title, ch.link, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.CHANNEL,
                style: 'primary'
            })
        ];
    });

    rows.push([
        createInlineButton(BUTTONS.CHECK_SUB, callbackData, {
            icon_custom_emoji_id: CUSTOM_EMOJIS.CHECK,
            style: 'success'
        })
    ]);

    rows.push([
        createInlineButton(BUTTONS.PREMIUM_SUB, 'premium_sub', {
            icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
            style: 'primary'
        })
    ]);

    return Markup.inlineKeyboard(rows);
}

// 3. Premium obuna narxlari klaviaturasi
function getPremiumKeyboard() {
    return Markup.inlineKeyboard([
        [
            createInlineButton(BUTTONS.PREMIUM_10, 'prem_plan_10', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'primary'
            })
        ],
        [
            createInlineButton(BUTTONS.PREMIUM_30, 'prem_plan_30', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'success'
            })
        ],
        [
            createInlineButton(BUTTONS.PREMIUM_365, 'prem_plan_365', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'primary'
            })
        ]
    ]);
}

// 4. Premium tarif tanlangandan keyingi klaviatura
function getPremiumPlanDetailKeyboard() {
    const rows = [];
    const contactLink = process.env.PREMIUM_LINK
        || (process.env.ADMIN_USERNAME ? `https://t.me/${process.env.ADMIN_USERNAME.replace(/^@/, '')}` : null);

    if (contactLink) {
        rows.push([
            createUrlButton(BUTTONS.PREMIUM_CONTACT, contactLink, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.LINK,
                style: 'success'
            })
        ]);
    }

    rows.push([
        createInlineButton(BUTTONS.BACK, 'premium_sub', {
            icon_custom_emoji_id: CUSTOM_EMOJIS.NO,
            style: 'primary'
        })
    ]);

    return Markup.inlineKeyboard(rows);
}

// 5. Kanalni o'chirish klaviaturasi
function getDeleteChannelKeyboard(channelId, isPhase2 = false) {
    const callbackData = isPhase2 ? `del2_${channelId}` : `del_${channelId}`;
    return Markup.inlineKeyboard([
        [
            createInlineButton(BUTTONS.DELETE_CH, callbackData, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.DELETE,
                style: 'danger'
            })
        ]
    ]);
}

// 6. Reklama turi klaviaturasi
function getBroadcastTypeKeyboard() {
    return Markup.inlineKeyboard([
        [
            createInlineButton(BUTTONS.MSG_SIMPLE, 'msg_simple', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.POST,
                style: 'primary'
            })
        ],
        [
            createInlineButton(BUTTONS.MSG_FORWARD, 'msg_forward', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.FORWARD,
                style: 'primary'
            })
        ]
    ]);
}

// 7. Reklamaga tugma qo'shish so'rovi
function getBroadcastConfirmKeyboard() {
    return Markup.inlineKeyboard([
        [
            createInlineButton(BUTTONS.BTN_YES, 'btn_yes', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.YES,
                style: 'success'
            }),
            createInlineButton(BUTTONS.BTN_NO, 'btn_no', {
                icon_custom_emoji_id: CUSTOM_EMOJIS.NO,
                style: 'danger'
            })
        ]
    ]);
}

// 8. Kino havolasi inline tugmasi
function getMovieLinkKeyboard(link) {
    if (!link) return null;
    return Markup.inlineKeyboard([
        [
            createUrlButton(BUTTONS.WATCH_MOVIE, link, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.MOVIE,
                style: 'primary'
            })
        ]
    ]);
}

// 8b. Admin: foydalanuvchiga Premium berish/bekor qilish klaviaturasi
function getAdminGrantPremiumKeyboard(targetUserId) {
    return Markup.inlineKeyboard([
        [
            createInlineButton('10 kun', `grant_prem_${targetUserId}_10`, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'primary'
            }),
            createInlineButton('30 kun', `grant_prem_${targetUserId}_30`, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'success'
            }),
            createInlineButton('365 kun', `grant_prem_${targetUserId}_365`, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.PREMIUM,
                style: 'primary'
            })
        ],
        [
            createInlineButton(BUTTONS.REVOKE_PREMIUM, `revoke_prem_${targetUserId}`, {
                icon_custom_emoji_id: CUSTOM_EMOJIS.DELETE,
                style: 'danger'
            })
        ]
    ]);
}

// 9. Xatoliklarni avtomatik bartaraf etuvchi fallback tizimi
// Tugmalardagi icon_custom_emoji_id va matndagi <tg-emoji> alohida boshqariladi,
// shunda birida xato chiqsa ikkinchisi ishlashda davom etadi va aniq xato konsolga chiqadi.
function setupCustomEmojiFallback(bot) {
    const origCallApi = bot.telegram.callApi.bind(bot.telegram);

    function hasButtonCustomEmoji(obj) {
        if (!obj || typeof obj !== 'object') return false;
        return JSON.stringify(obj).includes('icon_custom_emoji_id');
    }

    function hasTextCustomEmoji(obj) {
        if (!obj || typeof obj !== 'object') return false;
        return JSON.stringify(obj).includes('<tg-emoji');
    }

    function stripTgEmojiTags(str) {
        if (typeof str !== 'string') return str;
        return str
            .replace(/<tg-emoji\b[^>]*>[\s\S]*?<\/tg-emoji>/gi, '')
            .replace(/[ \t]{2,}/g, ' ')
            .replace(/^[ \t]+/gm, '')
            .replace(/[ \t]+$/gm, '');
    }

    function stripButtonEmoji(obj) {
        if (!obj || typeof obj !== 'object') return obj;
        const copy = JSON.parse(JSON.stringify(obj));

        if (copy.reply_markup) {
            if (Array.isArray(copy.reply_markup.inline_keyboard)) {
                copy.reply_markup.inline_keyboard = copy.reply_markup.inline_keyboard.map(row =>
                    row.map(btn => {
                        const { icon_custom_emoji_id, ...rest } = btn;
                        return rest;
                    })
                );
            }
            if (Array.isArray(copy.reply_markup.keyboard)) {
                copy.reply_markup.keyboard = copy.reply_markup.keyboard.map(row =>
                    row.map(btn => {
                        if (typeof btn === 'object' && btn !== null) {
                            const { icon_custom_emoji_id, ...rest } = btn;
                            return rest;
                        }
                        return btn;
                    })
                );
            }
        }
        return copy;
    }

    function stripTextEmoji(obj) {
        if (!obj || typeof obj !== 'object') return obj;
        const copy = JSON.parse(JSON.stringify(obj));

        if (typeof copy.text === 'string') {
            copy.text = stripTgEmojiTags(copy.text);
        }
        if (typeof copy.caption === 'string') {
            copy.caption = stripTgEmojiTags(copy.caption);
        }
        return copy;
    }

    bot.telegram.callApi = async function (method, payload, options) {
        try {
            return await origCallApi(method, payload, options);
        } catch (err) {
            const errMsg = err.message || '';
            const isButtonEmojiError =
                hasButtonCustomEmoji(payload) && (
                    errMsg.includes('BUTTON_CUSTOM_EMOJI') ||
                    errMsg.includes('icon_custom_emoji_id') ||
                    errMsg.includes('DOCUMENT_INVALID') ||
                    errMsg.includes('custom_emoji') ||
                    errMsg.includes('CUSTOM_EMOJI')
                );
            const isTextEmojiError =
                hasTextCustomEmoji(payload) && (
                    errMsg.includes('custom_emoji') ||
                    errMsg.includes('CUSTOM_EMOJI') ||
                    errMsg.includes('DOCUMENT_INVALID') ||
                    errMsg.includes('tg-emoji')
                );

            if (isButtonEmojiError) {
                console.warn(`[Custom Emoji Fallback] ${method} tugma stikeri xatosi: ${errMsg}`);
                const withoutBtnEmoji = stripButtonEmoji(payload);
                try {
                    const res = await origCallApi(method, withoutBtnEmoji, options);
                    if (errMsg.includes('BUTTON_CUSTOM_EMOJI') || errMsg.includes('icon_custom_emoji_id')) {
                        buttonCustomEmojiSupported = false;
                    }
                    return res;
                } catch (err2) {
                    const err2Msg = err2.message || '';
                    if (hasTextCustomEmoji(withoutBtnEmoji) && (
                        err2Msg.includes('custom_emoji') ||
                        err2Msg.includes('CUSTOM_EMOJI') ||
                        err2Msg.includes('DOCUMENT_INVALID') ||
                        err2Msg.includes('tg-emoji')
                    )) {
                        console.warn(`[Custom Emoji Fallback] ${method} matn stikeri xatosi: ${err2Msg}`);
                        const withoutAnyEmoji = stripTextEmoji(withoutBtnEmoji);
                        const res2 = await origCallApi(method, withoutAnyEmoji, options);
                        return res2;
                    }
                    throw err2;
                }
            }

            if (isTextEmojiError) {
                console.warn(`[Custom Emoji Fallback] ${method} matn stikeri xatosi: ${errMsg}`);
                const withoutTextEmoji = stripTextEmoji(payload);
                return await origCallApi(method, withoutTextEmoji, options);
            }

            throw err;
        }
    };
}

module.exports = {
    CUSTOM_EMOJIS,
    PREMIUM_PLANS,
    BUTTONS,
    pe,
    createInlineButton,
    createUrlButton,
    createKeyboardButton,
    getAdminKeyboard,
    getSubscriptionKeyboard,
    getPremiumKeyboard,
    getPremiumPlanDetailKeyboard,
    getDeleteChannelKeyboard,
    getBroadcastTypeKeyboard,
    getBroadcastConfirmKeyboard,
    getMovieLinkKeyboard,
    getAdminGrantPremiumKeyboard,
    setupCustomEmojiFallback
};
