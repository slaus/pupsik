"use client";

import Link from "next/link";
import { getCategoryFullUrl } from "@/lib/categoryUtils";

export default function CatalogMegaMenu({
  categories,
  categoryTree,
  activeCategory,
  onActiveCategoryChange,
  onLinkClick,
}) {
  const activeParent = categoryTree.find((cat) => cat.id === activeCategory);

  return (
    <div
      className="hidden md:flex absolute left-0 right-0 top-full bg-white shadow-lg z-40"
      style={{
        width: "99vw",
        left: "50%",
        transform: "translateX(-50%)",
      }}
      onClick={(e) => {
        if (e.target.closest("a")) {
          onLinkClick();
        }
      }}
    >
      <div className="container mx-auto px-4 py-6 flex gap-8 w-full">
        <div className="w-1/4 border-r pr-6">
          <ul className="text-sm">
            {categoryTree.map((cat) => (
              <li key={cat.id}>
                <button
                  className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition-colors ${
                    activeCategory === cat.id
                      ? "bg-gray-100 font-semibold text-blue-600"
                      : ""
                  }`}
                  onClick={() => onActiveCategoryChange(cat.id)}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-3/4">
          {activeParent && (
            <div>
              <Link
                href={getCategoryFullUrl(activeParent.id, categories)}
                className="font-bold text-lg mb-3 text-gray-700 hover:text-blue-500 block"
              >
                {activeParent.name}
              </Link>
              <div className="grid grid-cols-3 gap-4 text-sm">
                {activeParent.children.map((child) => (
                  <div key={child.id}>
                    <Link
                      href={getCategoryFullUrl(child.id, categories)}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      {child.name}
                    </Link>
                    {child.children && child.children.length > 0 && (
                      <ul className="mt-1 space-y-1 text-sm text-gray-600">
                        {child.children.map((grand) => (
                          <li key={grand.id}>
                            <Link
                              href={getCategoryFullUrl(grand.id, categories)}
                              className="hover:text-blue-500"
                            >
                              {grand.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}