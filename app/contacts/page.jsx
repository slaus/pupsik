'use client';

import { useState } from 'react';
import SliderCaptcha from '@/components/captcha/SliderCaptcha';

export default function ContactsPage() {
  const [form, setForm] = useState({
    email: '',
    phone: '',
    message: '',
  });
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const isFormFilled = ['phone', 'message'].every((key) => form[key].trim() !== '');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormFilled) {
      setStatus('error');
      alert('Телефон та повідомлення обов\'язкові для заповнення');
      return;
    }
    if (!captchaPassed) {
      setStatus('error');
      alert('Будь ласка, підтвердіть, що ви не робот');
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ email: '', phone: '', message: '' });
        setCaptchaPassed(false);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-heading mb-4">Контакти</h1>
      <div className="mb-6 space-y-1">
        <p><span className="font-medium">Телефон:</span> +380951667070</p>
        <p><span className="font-medium">Email:</span> info@moymalysh.org</p>
        <p><span className="font-medium">Адреса:</span> м. Київ, вул. Хрещатик, 1</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block font-medium">Email (необов'язково)</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block font-medium">Телефон <span className="text-red-500">*</span></label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="+380501234567"
          />
        </div>
        <div>
          <label htmlFor="message" className="block font-medium">Повідомлення <span className="text-red-500">*</span></label>
          <textarea
            id="message"
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="Хочу запитати про..."
          />
        </div>

        <div>
          <SliderCaptcha 
            onVerify={() => setCaptchaPassed(true)} 
            disabled={!isFormFilled}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !isFormFilled || !captchaPassed}
          className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-blue-200 dynamic-transition"
        >
          {loading ? 'Відправка повідомлення...' : 'Надіслати повідомлення'}
        </button>

        {status === 'success' && (
          <div className="text-green-600 text-center font-medium">Ваше повідомлення надіслано! Ми відповімо найближчим часом.</div>
        )}
        {status === 'error' && (
          <div className="text-red-600 text-center font-medium">Сталася помилка. Спробуйте пізніше.</div>
        )}
      </form>
    </div>
  );
}