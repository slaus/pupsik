"use client";

import Link from "next/link";
import { MENU_ITEMS } from "./menuItems";

export default function DesktopNav({ onCatalogToggle }) {
  return (
    <nav className="hidden md:flex flex-1 justify-center">
      <ul className="flex gap-6 text-sm font-medium">
        {MENU_ITEMS.map((item) => (
          <li key={item.name}>
            {item.hasDropdown ? (
              <button
                className="hover:text-blue-500 flex items-center gap-1"
                onClick={onCatalogToggle}
              >
                {item.name}
                <span className="text-xs">▼</span>
              </button>
            ) : (
              <Link href={item.href} className="hover:text-blue-500">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}