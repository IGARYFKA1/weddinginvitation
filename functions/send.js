export async function onRequestPost(context) {
  const { request, env } = context;
  const data = await request.json();

  let text;

  if (data.attendance === "no") {
    text = `😢 Не сможет прийти\n\nФИО: ${data.fullname}`;
  } else {
    const guestsText = data.guests ? `${data.guests} чел.` : "1 чел.";
    const drinksText = data.drinks?.length ? data.drinks.join(", ") : "-";
    text = `💍 Новая заявка\n\nФИО: ${data.fullname}\nГостей со мной: ${guestsText}\nНапитки: ${drinksText}\nПожелания: ${data.wishes || "-"}`;
  }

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

window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});
