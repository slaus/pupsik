"use client";

import Link from "next/link";
import { MENU_ITEMS } from "./menuItems";
import { getCategoryFullUrl } from "@/lib/categoryUtils";

export default function MobileMenu({
  open,
  categories,
  categoryTree,
  catalogOpen,
  onCatalogToggle,
  onLinkClick,
  maxHeight,
}) {
  return (
    <nav
      className={`md:hidden ${open ? "block" : "hidden"} container mx-auto px-4 py-2 border-t overflow-y-auto`}
      style={{ maxHeight }}
      onClick={(e) => {
        if (e.target.closest("a")) {
          onLinkClick();
        }
      }}
    >
      <ul className="flex flex-col gap-3 text-sm font-medium">
        {MENU_ITEMS.map((item) => {
          if (item.hasDropdown) {
            return (
              <li key={item.name}>
                <button
                  className="hover:text-blue-500 flex items-center gap-1"
                  onClick={onCatalogToggle}
                >
                  {item.name}
                  <span className="text-xs">▼</span>
                </button>
                {catalogOpen && categoryTree.length > 0 && (
                  <ul className="ml-4 mt-2 space-y-2 border-l pl-2">
                    {categoryTree.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          href={getCategoryFullUrl(cat.id, categories)}
                          className="hover:text-blue-500"
                        >
                          {cat.name}
                        </Link>
                        {cat.children && cat.children.length > 0 && (
                          <ul className="ml-4 space-y-1 text-sm text-gray-600">
                            {cat.children.map((child) => (
                              <li key={child.id}>
                                <Link
                                  href={getCategoryFullUrl(
                                    child.id,
                                    categories,
                                  )}
                                  className="hover:text-blue-500"
                                >
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          }
          return (
            <li key={item.name}>
              <Link href={item.href} className="hover:text-blue-500">
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}