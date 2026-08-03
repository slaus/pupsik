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
            /{" "}
            <Link className="hover:text-blue-500" href="/blog">
              Блог
            </Link>
          </span>
        <span>
          {" "}
          / <span className="text-gray-600 font-medium">Стаття блога</span>
        </span>
      </nav>
      <h1 className="text-3xl font-heading mb-4">Стаття блога</h1>
      <p>Стаття блога...</p>
    </div>
  );
}
