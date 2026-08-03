import Link from "next/link";

export default function BlogPage() {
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
          / <span className="text-gray-600 font-medium">Блог</span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Блог</h1>
      <p>Наш блог...</p>
    </div>
  );
}
