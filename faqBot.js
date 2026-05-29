const faqs = require('./faqs.json');

function getFAQAnswer(message) {
    const lower = message.toLowerCase().trim();
    for (const faq of faqs) {
        const words = faq.question.split(' ');
        const matchCount = words.filter(word => lower.includes(word)).length;
        if (matchCount >= 2) {
            return `❓ *FAQ:*\n${faq.answer}`;
        }
    }
    return null;
}

module.exports = { getFAQAnswer };