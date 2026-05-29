const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { getAutoReply } = require('./autoReply');
const { getFAQAnswer } = require('./faqBot');
const { logMessage } = require('./logger');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('📱 Scan this QR code with your WhatsApp app');
});

client.on('ready', () => {
    console.log('✅ Bot is connected and ready!');
    console.log('🤖 Auto-Reply: ON');
    console.log('❓ FAQ Bot: ON');
    console.log('📝 Logger: ON');
});

client.on('message', async (msg) => {
    if (msg.from.endsWith('@g.us')) return;

    if (msg.fromMe) return;

    console.log(`📩 Message from ${msg.from}: ${msg.body}`);

    let reply = null;

    reply = getAutoReply(msg.body);

    if (!reply) {
        reply = getFAQAnswer(msg.body);
    }

    if (!reply) {
        reply = '🤖 Sorry, I did not understand that.\nType *help* to see what I can do.';
    }

    
    await msg.reply(reply);

  
    logMessage(msg.from, msg.body, reply);
});

client.on('auth_failure', () => {
    console.log('❌ Authentication failed. Delete .wwebjs_auth folder and try again.');
});

client.initialize();