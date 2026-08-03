"use client";

import { useState } from "react";
import SliderCaptcha from "@/components/captcha/SliderCaptcha";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const isFormFilled = ["name", "phone", "message"].every(
    (key) => form[key].trim() !== "",
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormFilled) {
      setStatus("error");
      alert("Ім'я, телефон та повідомлення обов'язкові для заповнення");
      return;
    }
    if (!captchaPassed) {
      setStatus("error");
      alert("Будь ласка, підтвердіть, що ви не робот");
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
        setCaptchaPassed(false);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-heading mb-6">Зв'яжіться з нами</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:border-blue-500 transition"
            placeholder="Ваше ім'я"
          />
        </div>
        <div>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:border-blue-500 transition"
            placeholder="Номер телефону"
          />
        </div>
        <div>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:border-blue-500 transition"
            placeholder="Електронна адреса"
          />
        </div>
        <div>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            value={form.message}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-3xl px-6 py-3 focus:outline-none focus:border-blue-500 transition resize-none"
            placeholder="Напишіть ваш коментар тут..."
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
          className="px-10 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-blue-200 dynamic-transition"
        >
          {loading ? "Відправка..." : "Надіслати"}
        </button>

        {status === "success" && (
          <div className="text-green-600 font-medium">
            Ваше повідомлення надіслано! Ми відповімо найближчим часом.
          </div>
        )}
        {status === "error" && (
          <div className="text-red-600 font-medium">
            Сталася помилка. Спробуйте пізніше.
          </div>
        )}
      </form>
    </div>
  );
}