import Link from "next/link";

export default function AboutPage() {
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
          / <span className="text-gray-600 font-medium">Про магазин</span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Про магазин</h1>
      <p>Текст про магазин...</p>
    </div>
  );
}
