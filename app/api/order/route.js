import { NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';
import { incrementHit } from '@/lib/data';

export async function POST(request) {
  const { name, phone, city, branch, items, total } = await request.json();

  if (!phone || !items || items.length === 0) {
    return NextResponse.json({ error: 'Не всі поля заповнені' }, { status: 400 });
  }

  for (const item of items) {
    incrementHit(item.id);
  }

  const message = `
🛍️ <b>Нове замовлення з сайту!</b>

👤 Ім'я: <b>${name}</b>
📞 Телефон: <b>${phone}</b>
🏙️ Місто: <b>${city}</b>
📦 Відділення Нової Пошти: <b>${branch}</b>

🛒 <b>Товари:</b>
${items.map(item => `🔹 ${item.name} x ${item.quantity} = <b>${item.price * item.quantity} грн.</b>`).join('\n')}

💳 Загальна сума: <b>${total} грн.</b>
  `;

  await sendTelegramMessage(message);
  return NextResponse.json({ success: true });
}