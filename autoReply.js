const autoReplies = {
    'hello': `👋 *Welcome to Nexe Agent!*\n\nHi there! We're glad you reached out. 😊\nWe specialize in smart automation and digital solutions.\n\nHow can we help you today?\nType *help* to see all available options.`,

    'hi': `👋 *Hello! Welcome to Nexe Agent!*\n\nThank you for contacting us. We're here to assist you with all your automation needs.\n\nType *help* to explore what we offer.`,

    'hey': `👋 *Hey! Great to hear from you!*\n\nWelcome to Nexe Agent — your partner in smart digital solutions.\n\nType *help* to get started.`,

    'help': `📋 *Nexe Agent — Help Menu*\n\nHere's what you can ask me:\n\n1️⃣ *services* — What we offer\n2️⃣ *price* — Our pricing plans\n3️⃣ *hours* — Working hours\n4️⃣ *location* — Where we are\n5️⃣ *contact* — Get in touch\n6️⃣ *faq* — Common questions\n7️⃣ *order* — How to place an order\n8️⃣ *about* — About Nexe Agent\n\nJust type any keyword above and I'll respond instantly! 🚀`,

    'services': `🛠️ *Our Services at Nexe Agent*\n\n✅ *WhatsApp Automation* — Auto-reply bots & FAQ systems\n✅ *Web Design* — Modern, responsive websites\n✅ *SEO Optimization* — Rank higher on Google\n✅ *Social Media Management* — Grow your online presence\n✅ *AI Chatbots* — Smart bots for your business\n✅ *Digital Marketing* — Reach your target audience\n\nInterested in any service? Type *price* for pricing or *contact* to talk to our team.`,

    'price': `💰 *Nexe Agent — Pricing Plans*\n\n📦 *Basic Plan* — Rs. 5,000/month\n• WhatsApp Auto-Reply Bot\n• 10 FAQ Responses\n• Monthly Report\n\n📦 *Standard Plan* — Rs. 12,000/month\n• Everything in Basic\n• Web Design (5 pages)\n• SEO Setup\n• Social Media (2 platforms)\n\n📦 *Premium Plan* — Rs. 25,000/month\n• Everything in Standard\n• AI Chatbot Integration\n• Full Digital Marketing\n• Priority Support 24/7\n\n💬 Need a custom plan? Type *contact* to discuss with our team!`,

    'hours': `🕐 *Nexe Agent — Working Hours*\n\n📅 Monday to Friday: *9:00 AM – 7:00 PM* (PKT)\n📅 Saturday: *10:00 AM – 4:00 PM* (PKT)\n🚫 Sunday: Closed\n\n⚡ Our bot is available *24/7* for instant replies!\nFor human support, contact us during working hours.\n\nType *contact* to reach our team directly.`,

    'location': `📍 *Nexe Agent — Location*\n\nWe are based in *Lahore, Pakistan* 🇵🇰\n\nWe serve clients *nationwide and internationally* through online platforms.\n\n🌐 All our services are delivered remotely.\n📧 Email: support@nexeagent.com\n\nType *contact* for more ways to reach us.`,

    'contact': `📞 *Contact Nexe Agent*\n\n📧 *Email:* support@nexeagent.com\n📱 *WhatsApp:* You're already here! 😊\n🌐 *Website:* www.nexeagent.com\n📍 *Location:* Lahore, Pakistan\n\n⏰ We respond within *1–2 hours* during working hours.\n\nType *hours* to see our working schedule.`,

    'about': `🏢 *About Nexe Agent*\n\nNexe Agent is a *digital solutions company* based in Lahore, Pakistan 🇵🇰\n\nWe help businesses grow through:\n• Smart Automation\n• Professional Web Design\n• AI-powered Chatbots\n• Digital Marketing\n\n💡 Our mission is to make technology *simple and accessible* for every business.\n\n📅 Established: 2024\n👥 Serving 50+ happy clients\n\nType *services* to see what we offer!`,

    'order': `🛒 *How to Place an Order*\n\n📝 It's simple! Just follow these steps:\n\n*Step 1:* Tell us which service you need\n*Step 2:* Share your requirements & budget\n*Step 3:* We send you a detailed quote within 24 hours\n*Step 4:* Confirm the order & make payment\n*Step 5:* We start working on your project! 🚀\n\n💬 Ready to start? Just reply with your requirements or type *contact* to speak with our team.`,

    'faq': `❓ *Frequently Asked Questions*\n\nHere are some quick answers:\n\n*Q: How long does a project take?*\nA: Typically 3–7 working days depending on complexity.\n\n*Q: What payment methods do you accept?*\nA: JazzCash, EasyPaisa, and bank transfer.\n\n*Q: Do you offer refunds?*\nA: Yes, we have a 7-day refund policy.\n\n*Q: Do you work with international clients?*\nA: Yes! We serve clients worldwide. 🌍\n\nHave more questions? Type *contact* to reach our team!`,

    'bye': `👋 *Thank you for contacting Nexe Agent!*\n\nIt was a pleasure assisting you. 😊\n\nDon't hesitate to reach out anytime — we're always here to help!\n\n🌟 Have a wonderful day!\n\n— *Team Nexe Agent*`,
};

function getAutoReply(message) {
    const lower = message.toLowerCase().trim();
    for (const keyword in autoReplies) {
        if (lower.includes(keyword)) {
            return autoReplies[keyword];
        }
    }
    return null;
}

module.exports = { getAutoReply };