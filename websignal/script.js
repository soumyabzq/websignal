const signalsList = document.getElementById('signals');
const sendTestBtn = document.getElementById('sendTest');

sendTestBtn.addEventListener('click', () => {
    const asset = "XAU/USD";
    const time = "5m";
    const type = "CALL";
    const score = 85;
    const now = new Date().toLocaleTimeString();

    const msg = `📢 <b>OMGTG SIGNAL🐚</b>
📌 <b>Pair:</b> ${asset}
⏱️ <b>Timeframe:</b> ${time}
${type === 'CALL' ? '📈' : '📉'} <b>Signal:</b> ${type}
🧪 <b>Score:</b> ${score}
🕒 <b>Logged at:</b> ${now}`;

    // Show on page
    const li = document.createElement('li');
    li.innerHTML = msg;
    signalsList.prepend(li);

    // Send to Netlify function
    fetch('/.netlify/functions/sendSignal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ msg })
    })
    .then(res => res.text())
    .then(console.log)
    .catch(console.error);
});