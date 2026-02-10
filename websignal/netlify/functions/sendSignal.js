import fetch from 'node-fetch';

export async function handler(event, context) {
    try {
        const { msg } = JSON.parse(event.body);

        const TELEGRAM_TOKEN = "7578460707:AAFLtbu-D32c1rCbBr8X1jzVB81Z8aXvX7E";
        const TELEGRAM_CHAT = "-1002421507113";

        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: TELEGRAM_CHAT, text: msg, parse_mode: "HTML" })
        });

        const data = await response.json();

        return {
            statusCode: 200,
            body: `Signal sent! Telegram response: ${JSON.stringify(data)}`
        };
    } catch (err) {
        return { statusCode: 500, body: 'Error: ' + err.message };
    }
}