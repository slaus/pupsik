"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setQuery("");
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form
      ref={searchRef}
      onSubmit={handleSubmit}
      className="flex items-center justify-end relative w-full"
    >
      {isOpen && (
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Пошук..."
          className="rounded-xl px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white text-gray-800 absolute right-0 w-full"
          autoFocus
        />
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-transparent p-1"
        aria-label="Пошук"
      >
        <img src="/images/search.svg" alt="Пошук" className="w-5 h-5" />
      </button>
      {isOpen && (
        <button type="submit" className="hidden">
          Знайти
        </button>
      )}
    </form>
  );
}
