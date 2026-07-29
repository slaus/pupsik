import { NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';

export async function POST(request) {
  try {
    const { email, phone, message } = await request.json();

    if (!phone || !message) {
      return NextResponse.json({ error: 'Телефон та повідомлення обов\'язкові' }, { status: 400 });
    }

    const text = `
📩 <b>Нове повідомлення з сайту!</b>

📞 Телефон: <b>${phone}</b>
📧 Email: <b>${email || 'не вказано'}</b>
💬 Повідомлення: 
${message}
    `;

    await sendTelegramMessage(text);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Помилка сервера' }, { status: 500 });
  }
}