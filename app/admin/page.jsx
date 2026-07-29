"use client";

import { useState, useEffect } from "react";
import { ADMIN_TOKEN } from "@/lib/constants";
import { useRouter, useSearchParams } from "next/navigation";
import { SITE_NAME, XML_URL } from "@/lib/constants";
import Modal from "@/components/ui/Modal";
import SliderCaptcha from "@/components/captcha/SliderCaptcha";

export default function AdminPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();

  const [authenticated, setAuthenticated] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [siteEnabled, setSiteEnabled] = useState(true);
  const [status, setStatus] = useState("");
  const [clearingHits, setClearingHits] = useState(false);
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: null,
    message: "",
  });
  const [modalKey, setModalKey] = useState(0);

  useEffect(() => {
    if (token !== ADMIN_TOKEN) {
      router.push("/");
      return;
    }
    setAuthenticated(true);
    fetch("/api/admin/toggle-site")
      .then((res) => res.json())
      .then((data) => setSiteEnabled(data.enabled));
    fetchStatus();
  }, [token, router]);

  useEffect(() => {
    let interval;
    if (parsing) {
      interval = setInterval(() => {
        fetchStatus();
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [parsing]);

  async function fetchStatus() {
    try {
      const res = await fetch("/api/admin/status", { cache: "no-store" });
      const data = await res.json();
      setProgress(data.progress || 0);
      setTotalProducts(data.totalProducts || 0);
      setTotalCategories(data.totalCategories || 0);
      setStatus(data.status || "");

      if (
        data.progress === 100 ||
        data.status?.includes("Готово") ||
        data.status?.includes("Помилка")
      ) {
        setParsing(false);
      }
    } catch {}
  }

  const handleParse = async (source) => {
    if (parsing) return;
    setParsing(true);
    setProgress(0);
    setStatus("Починаємо парсинг...");

    fetch("/api/admin/parse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source }),
    }).catch((err) => {
      console.error(err);
      setStatus("Помилка при запуску парсингу");
      setParsing(false);
    });
  };

  const handleFileUpload = async (file) => {
    setParsing(true);
    setProgress(0);
    setStatus("Парсинг файлу...");

    const formData = new FormData();
    formData.append("file", file);

    fetch("/api/admin/parse", {
      method: "POST",
      body: formData,
    }).catch((err) => {
      console.error(err);
      setStatus("Помилка при завантаженні файлу");
      setParsing(false);
    });
  };

  const toggleSite = async () => {
    const newState = !siteEnabled;
    await fetch("/api/admin/toggle-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: newState }),
    });
    setSiteEnabled(newState);
  };

  const openConfirmModal = (type, message) => {
    setModalKey((k) => k + 1);
    setConfirmModal({ open: true, type, message });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ open: false, type: null, message: "" });
  };

  const clearData = () => {
    openConfirmModal(
      "clearData",
      "Ви впевнені, що хочете видалити всі товари, категорії та зображення? Цю дію неможливо скасувати.",
    );
  };

  const clearHits = () => {
    openConfirmModal(
      "clearHits",
      "Ви впевнені, що хочете очистити лічильники хітів продажу? Цю дію неможливо скасувати.",
    );
  };

  const handleConfirmed = async () => {
    const type = confirmModal.type;
    closeConfirmModal();

    if (type === "clearData") {
      await fetch("/api/admin/clear", { method: "POST" });
      setTotalProducts(0);
      setTotalCategories(0);
      setProgress(0);
      setStatus("Дані очищено");
    } else if (type === "clearHits") {
      setClearingHits(true);
      try {
        const res = await fetch("/api/admin/clear-hits", { method: "POST" });
        const data = await res.json();
        if (data.error) {
          setStatus("Помилка: " + data.error);
        } else {
          setStatus("Хіти очищено");
        }
      } catch (e) {
        setStatus("Помилка очищення хітів");
      } finally {
        setClearingHits(false);
      }
    }
  };

  const refreshImages = async (onlyFailed = false) => {
    if (parsing) return;
    setParsing(true);
    setProgress(0);
    setStatus(onlyFailed ? "Повторне завантаження помилкових зображень..." : "Оновлення зображень...");
    try {
      const res = await fetch("/api/admin/refresh-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ onlyFailed }),
      });
      const data = await res.json();
      if (data.error) {
        setStatus("Помилка: " + data.error);
      } else {
        setStatus(
          `Оновлення завершено. Завантажено: ${data.downloaded}, пропущено: ${data.skipped}, помилок: ${data.failed}`,
        );
        await fetchStatus();
      }
    } catch (e) {
      setStatus("Помилка оновлення");
    } finally {
      setParsing(false);
    }
  };

  if (!authenticated) return null;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-heading mb-6">Адмінка {SITE_NAME}</h1>
      <div className="space-y-6">
        <div className="pr-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">Стан сайту:</span>
            <button
              onClick={toggleSite}
              className={`px-4 py-2 rounded-xl text-sm text-white transition ${siteEnabled ? "bg-green-500" : "bg-red-500"}`}
            >
              {siteEnabled ? "Сайт увімкнено" : "Сайт вимкнено"}
            </button>
          </div>
        </div>
        <div className="space-y-6 mb-5">
          
          <a href={XML_URL}
            target="_blank"
            className="hover:text-blue-700 text-blue-500 transition"
          >
            Перехід на сайт партнера
          </a>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => handleParse("url")}
            disabled={parsing}
            className="px-4 py-2 bg-blue-500 text-sm text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 transition"
          >
            Парсити з URL
          </button>
          <button
            onClick={() => document.getElementById("xml-upload").click()}
            disabled={parsing}
            className="px-4 py-2 bg-green-500 text-sm text-white rounded-xl hover:bg-green-600 disabled:opacity-50 transition"
          >
            Завантажити XML файл
          </button>
          <input
            id="xml-upload"
            type="file"
            accept=".xml"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              handleFileUpload(file);
              e.target.value = "";
            }}
          />

          <button
            onClick={() => refreshImages(false)}
            disabled={parsing}
            className="px-4 py-2 bg-purple-500 text-sm text-white rounded-xl hover:bg-purple-600 disabled:opacity-50 transition"
          >
            Оновити картинки
          </button>

          <button
            onClick={() => refreshImages(true)}
            disabled={parsing}
            className="px-4 py-2 bg-purple-700 text-sm text-white rounded-xl hover:bg-purple-800 disabled:opacity-50 transition"
          >
            Повторити тільки помилки
          </button>

          <button
            onClick={clearHits}
            disabled={clearingHits || parsing}
            className="px-4 py-2 bg-yellow-600 text-sm text-white rounded-xl hover:bg-yellow-700 disabled:opacity-50 transition"
          >
            {clearingHits ? "Очищення..." : "Очистити хіти"}
          </button>

          <button
            onClick={clearData}
            disabled={parsing || clearingHits}
            className="px-4 py-2 bg-red-500 text-sm text-white rounded-xl hover:bg-red-600 disabled:opacity-50 transition"
          >
            Очистити дані
          </button>
        </div>

        <div className="bg-gray-100 p-4 rounded-xl">
          <div className="grid grid-cols-2 gap-4 mb-2">
            <div>
              <span className="font-semibold">Товарів:</span> {totalProducts}
            </div>
            <div>
              <span className="font-semibold">Категорій:</span>{" "}
              {totalCategories}
            </div>
          </div>
          <div className="relative w-full h-4 bg-gray-300 rounded-xl overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="mt-2 text-sm text-gray-600">{status}</div>
          {parsing && (
            <div className="mt-1 text-xs text-blue-600 animate-pulse">
              Парсинг триває...
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={confirmModal.open}
        onClose={closeConfirmModal}
        title="Підтвердження дії"
      >
        <p className="text-gray-600 mb-4">{confirmModal.message}</p>
        <SliderCaptcha key={modalKey} onVerify={handleConfirmed} />
        <div className="flex justify-end">
          <button
            onClick={closeConfirmModal}
            className="px-4 py-2 text-sm text-white rounded-xl bg-gray-500 hover:bg-gray-600 transition mt-5"
          >
            Скасувати
          </button>
        </div>
      </Modal>
    </div>
  );
}