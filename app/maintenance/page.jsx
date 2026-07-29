import { SITE_NAME, PHONE_NUMBER } from "@/lib/constants";

export default function MaintenancePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center border rounded-xl shadow-lg p-10 m-4 max-h-fit m-auto">
      <img
        src="/images/logo.svg"
        className="h-15 md:h-20 mb-5"
        alt={SITE_NAME}
      />
      <h1 className="text-2xl font-heading">
        Сайт на технічному обслуговуванні
      </h1>
      <p className="text-sm">
        Оновлюємо товари. Будь ласка, завітайте пізніше.
      </p>
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="text-lg font-extrabold block mt-3 hover:text-blue-500"
      >
        {PHONE_NUMBER}
      </a>
    </div>
  );
}
