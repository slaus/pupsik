"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/hooks/useCart";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import ShopingCart from "@/components/cart/ShopingCart";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, isLoaded, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    branch: "",
  });
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [resultModal, setResultModal] = useState({
    open: false,
    success: false,
    message: "",
  });

  useEffect(() => {
    if (isLoaded && cart.length === 0 && !orderCompleted) {
      router.push("/cart");
    }
  }, [isLoaded, cart, router, orderCompleted]);

  const isNameValid = form.name.trim().split(/\s+/).filter(Boolean).length >= 2;
  const isFormFilled =
    isNameValid &&
    ["phone", "city", "branch"].every((key) => form[key].trim() !== "");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCaptchaVerify = () => {
    setCaptchaPassed(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isNameValid) {
      setResultModal({
        open: true,
        success: false,
        message: "Будь ласка, вкажіть ім'я та прізвище повністю",
      });
      return;
    }
    if (!isFormFilled) {
      setResultModal({
        open: true,
        success: false,
        message: "Будь ласка, заповніть усі поля",
      });
      return;
    }
    if (!captchaPassed) {
      setResultModal({
        open: true,
        success: false,
        message: "Будь ласка, підтвердіть, що ви не робот",
      });
      return;
    }
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: cart,
          total: totalPrice,
        }),
      });
      if (res.ok) {
        setOrderCompleted(true);
        clearCart();
        setResultModal({
          open: true,
          success: true,
          message: "Замовлення успішно оформлено! Дякуємо за покупку.",
        });
      } else {
        setResultModal({
          open: true,
          success: false,
          message: "Помилка при оформленні замовлення",
        });
      }
    } catch (e) {
      setResultModal({ open: true, success: false, message: "Помилка" });
    }
    setLoading(false);
  };

  const handleCloseResultModal = () => {
    const wasSuccess = resultModal.success;
    setResultModal({ open: false, success: false, message: "" });
    if (wasSuccess) {
      router.push("/");
    }
  };

  if (!isLoaded || (cart.length === 0 && !orderCompleted)) {
    return null;
  }

  return (
    <div>
      <nav className="text-sm text-gray-600 mb-4">
        <span>
          <Link className="hover:text-blue-500" href="/">
            Головна
          </Link>
        </span>
        <span>
          {" "}
          /{" "}
          <span className="text-gray-600 font-medium">
            Оформлення замовлення
          </span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Оформлення замовлення</h1>
      <div className="flex flex-col-reverse md:flex-row w-full gap-4 md:justify-between">
        <div className="flex flex-1 flex-col gap-4 border rounded-xl bg-gray-100 p-4 sm:p-5 md:max-w-[600px]">
          <h2 className="text-xl font-heading mb-4">Доставка</h2>
          <CheckoutForm
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCaptchaVerify={handleCaptchaVerify}
            isNameValid={isNameValid}
            isFormFilled={isFormFilled}
            captchaPassed={captchaPassed}
            loading={loading}
          />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5 md:max-w-[600px]">
          <h2 className="text-xl font-heading mb-4">Кошик з товарами</h2>
          <ShopingCart editable={false} />
        </div>
      </div>

      <Modal
        isOpen={resultModal.open}
        onClose={handleCloseResultModal}
        title={resultModal.success ? "Дякуємо!" : "Помилка"}
        closeOnBackdrop={!resultModal.success}
      >
        <p className="text-gray-600 mb-4">{resultModal.message}</p>
        <button
          onClick={handleCloseResultModal}
          className={`w-full py-2 rounded-xl text-white ${
            resultModal.success
              ? "bg-green-500 hover:bg-green-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {resultModal.success ? "На головну" : "Добре"}
        </button>
      </Modal>
    </div>
  );
}
