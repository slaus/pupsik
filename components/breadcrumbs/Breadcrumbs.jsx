import Link from 'next/link';

export default function Breadcrumbs({ items }) {
  return (
    <nav className="text-sm text-gray-600 mb-4">
      {items.map((item, idx) => (
        <span key={idx}>
          {idx > 0 && ' / '}
          {item.url ? (
            <Link href={item.url} className="hover:text-blue-500">{item.name}</Link>
          ) : (
            <span className="text-gray-600 font-medium">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}