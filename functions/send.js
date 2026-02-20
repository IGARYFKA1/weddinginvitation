export async function handler(event) {
  const data = JSON.parse(event.body || "{}");

  let text;
  if (data.attendance === "no") {
    text = `😢 Не сможет прийти\n\nФИО: ${data.fullname}`;
  } else {
    const guestsText = data.guests ? `${data.guests} чел.` : "1 чел.";
    const drinksText = data.drinks?.length ? data.drinks.join(", ") : "-";
    text = `💍 Новая заявка\n\nФИО: ${data.fullname}\nГостей со мной: ${guestsText}\nНапитки: ${drinksText}\nПожелания: ${data.wishes || "-"}`;
  }

  await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.CHAT_ID,
      text
    })
  });

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({ success: true })
  };
}
