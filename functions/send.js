exports.handler = async function(event) {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');

    let text;
    if (data.attendance === 'no') {
      text = `😢 Не сможет прийти\n\nФИО: ${data.fullname}`;
    } else {
      const guestsText = data.guests ? `${data.guests} чел.` : '1 чел.';
      const drinksText = data.drinks?.length ? data.drinks.join(', ') : '-';
      text = `💍 Новая заявка\n\nФИО: ${data.fullname}\nГостей со мной: ${guestsText}\nНапитки: ${drinksText}\nПожелания: ${data.wishes || '-'}`;
    }

    const res = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: process.env.CHAT_ID, text })
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error('Telegram error:', err);
      return { statusCode: 500, body: JSON.stringify({ error: err }) };
    }

    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true })
    };
  } catch (e) {
    console.error('Handler error:', e);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: e.message })
    };
  }
};
