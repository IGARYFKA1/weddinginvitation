export async function onRequestPost(context) {
  const { request, env } = context;
  const data = await request.json();

  const attendanceText =
    data.attendance === "yes" ? "Приду" : "Не приду";

  const guestsText =
    data.attendance === "yes"
      ? (data.guests ? `${data.guests} чел.` : "1 чел.")
      : "-";

  const drinksText =
    data.attendance === "yes" && data.drinks?.length
      ? data.drinks.join(", ")
      : "-";

  const text = `
💍 Новая заявка

ФИО: ${data.fullname}
Статус: ${attendanceText}
Количество гостей: ${guestsText}
Напитки: ${drinksText}
Пожелания: ${data.wishes || "-"}
`;

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        text: text
      })
    }
  );

  const respText = await telegramResponse.text();
  console.log("Telegram ответ:", respText);

  return new Response(JSON.stringify({ success: true }), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
