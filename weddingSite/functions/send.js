export async function onRequestPost(context) {
  const { request, env } = context;
  const data = await request.json();

  const text = `
Новая заявка 💍

Имя: ${data.name}
Телефон: ${data.phone}
Сообщение: ${data.message}
`;

  await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: env.CHAT_ID,
      text: text
    })
  });

  return new Response("OK", {
    headers: {
      "Access-Control-Allow-Origin": "*"
    }
  });
}
