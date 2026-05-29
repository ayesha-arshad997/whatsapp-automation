const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'conversations.log');

function logMessage(sender, message, reply) {
    const timestamp = new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' });
    const entry = `[${timestamp}]\nFROM: ${sender}\nMSG:  ${message}\nBOT:  ${reply || '(no reply sent)'}\n${'─'.repeat(60)}\n`;
    fs.appendFileSync(logFile, entry, 'utf8');
}

module.exports = { logMessage };
