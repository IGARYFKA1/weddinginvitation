export async function onRequestPost(context) {
  const { request, env } = context;

  let data;
  try {
    data = await request.json();
    console.log("Form data received:", data);
  } catch (err) {
    console.error("Ошибка парсинга JSON:", err);
    return new Response("Invalid JSON", { status: 400 });
  }

  const text = `
Новая заявка 💍

Имя: ${data.name}
Телефон: ${data.phone}
Сообщение: ${data.message}
`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        text: text
      })
    });

    const respText = await response.text();
    console.log("Telegram response:", respText);

    if (!response.ok) {
      console.error("Ошибка Telegram API:", respText);
    }
  } catch (err) {
    console.error("Ошибка fetch:", err);
  }

  return new Response("OK", {
    headers: {
      "Access-Control-Allow-Origin": "*"
    }
  });
}
