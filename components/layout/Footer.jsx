import Link from "next/link";
import {
  SITE_NAME,
  SITE_EMAIL,
  SITE_URL,
  FACEBOOK_LINK,
  INSTAGRAM_LINK,
  PINTEREST_LINK,
  SITE_TELEPHONE,
} from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      className="border-t mt-12 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/footer-bg.jpg')" }}
    >
      <div className="container mx-auto px-4 py-10 md:py-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        <div>
          <Link href="/" className="block w-120 h-35 mb-5">
            <img
              src="/images/logo.svg"
              className="w-120 h-35"
              alt={SITE_NAME}
            />
          </Link>
          <p className="text-clamp-xs">
            Телефон:{" "}
            <a
              href={`tel:${SITE_TELEPHONE}`}
              className="hover:text-blue-500 transition-colors text-xl font-semibold"
            >
              {SITE_TELEPHONE}
            </a>
          </p>
          <p className="text-clamp-xs">
            Email:{" "}
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="hover:text-blue-500 transition-colors text-xl font-semibold"
            >
              {SITE_EMAIL}
            </a>
          </p>
        </div>

        <div>
          <h4 className="font-heading text-clamp-sm mb-3">
            Інформація
          </h4>
          <ul className="space-y-2 text-clamp-xs">
            <li>
              <Link
                href="/about"
                className="hover:text-blue-500 transition-colors"
              >
                Про нас
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="hover:text-blue-500 transition-colors"
              >
                Питання та відповіді
              </Link>
            </li>
            <li>
              <Link
                href="/contacts"
                className="hover:text-blue-500 transition-colors"
              >
                Контакти
              </Link>
            </li>
            
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-clamp-sm mb-3">
            Товари
          </h4>
          <ul className="space-y-2 text-clamp-xs">
            <li>
              <Link
                href="/brands"
                className="hover:text-blue-500 transition-colors"
              >
                Бренди
              </Link>
            </li>
            <li>
              <Link
                href="/katalog/actions"
                className="hover:text-blue-500 transition-colors"
              >
                Акції
              </Link>
            </li>
            <li>
              <Link
                href="/katalog/hits"
                className="hover:text-blue-500 transition-colors"
              >
                Хіти
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-clamp-sm mb-3">
            Ми в соцмережах
          </h4>
          <div className="flex gap-4 text-2xl">
            <a
              href={FACEBOOK_LINK}
              target="_blank"
              className="w-8 h-8"
              aria-label="Facebook"
            >
              <img src="/images/iconfacebook.svg" alt="Facebook" />
            </a>
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              className="w-8 h-8"
              aria-label="Instagram"
            >
              <img src="/images/iconinstagram.svg" alt="Instagram" />
            </a>
            <a
              href={PINTEREST_LINK}
              target="_blank"
              className="w-8 h-8"
              aria-label="Pinterest"
            >
              <img src="/images/iconpinterest.svg" alt="Pinterest" />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-clamp-xs text-sm py-4 pb-10 md:pp-12">
        <a href={SITE_URL} className="hover:text-blue-500 transition-colors">
          {SITE_NAME}
        </a>{" "}
        © {new Date().getFullYear()}. <a href="https://site404.in.ua" target="_blank" className="hover:text-blue-500 transition-colors">Всі права захищені</a>.
      </div>
    </footer>
  );
}
