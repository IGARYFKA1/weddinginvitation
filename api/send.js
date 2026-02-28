export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const data = req.body;

    let text;
    if (data.attendance === 'no') {
      text = `😢 Не сможет прийти\n\nФИО: ${data.fullname}`;
    } else {
      const drinksText = data.drinks?.length ? data.drinks.join(', ') : '-';
      text = `💍 Новая заявка\n\nФИО: ${data.fullname}\nНапитки: ${drinksText}\nПожелания: ${data.wishes || '-'}`;
    }

    const tgRes = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,
          text
        })
      }
    );

    if (!tgRes.ok) {
      const err = await tgRes.text();
      return res.status(500).json({ error: err });
    }

    return res.status(200).json({ success: true });

  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}