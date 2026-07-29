"use client";

import SliderCaptcha from "@/components/captcha/SliderCaptcha";

export default function CheckoutForm({
  form,
  onChange,
  onSubmit,
  onCaptchaVerify,
  isNameValid,
  isFormFilled,
  captchaPassed,
  loading,
}) {
  return (
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Ім'я та прізвище</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={onChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="Тарас Шевченко"
          />
          {form.name.trim() !== "" && !isNameValid && (
            <p className="text-red-500 text-sm mt-1">
              Вкажіть ім'я та прізвище через пробіл
            </p>
          )}
        </div>
        <div>
          <label className="block font-medium">Телефон</label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={onChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="+380501234567"
          />
        </div>
        <div>
          <label className="block font-medium">Населений пункт</label>
          <input
            type="text"
            name="city"
            required
            value={form.city}
            onChange={onChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="с. Кирилівка Черкаська область"
          />
        </div>
        <div>
          <label className="block font-medium">Відділення Нової Пошти</label>
          <input
            type="text"
            name="branch"
            required
            value={form.branch}
            onChange={onChange}
            className="w-full border rounded-xl px-3 py-2"
            placeholder="1"
          />
        </div>
        <div>
          <SliderCaptcha onVerify={onCaptchaVerify} disabled={!isFormFilled} />
        </div>
        <button
          type="submit"
          disabled={loading || !isFormFilled || !captchaPassed}
          className="w-full py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 disabled:bg-green-200"
        >
          {loading ? "Обробка..." : "Підтвердити замовлення"}
        </button>
      </form>
  );
}