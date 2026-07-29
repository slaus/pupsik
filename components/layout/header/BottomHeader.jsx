"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import CartIcon from "../../ui/CartIcon";
import { buildCategoryTree } from "@/lib/categoryTree";
import useStickyHeader from "@/hooks/useStickyHeader";
import useBodyScrollLock from "@/hooks/useBodyScrollLock";
import DesktopNav from "./DesktopNav";
import CatalogMegaMenu from "./CatalogMegaMenu";
import MobileMenu from "./MobileMenu";

export default function BottomHeader({ categories, stickyThreshold = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [topBarHeight, setTopBarHeight] = useState(0);
  const headerRef = useRef(null);
  const topBarRef = useRef(null);

  const { isFixed, isVisible } = useStickyHeader(stickyThreshold);

  const safeCategories = Array.isArray(categories) ? categories : [];
  const categoryTree = buildCategoryTree(safeCategories);

  useEffect(() => {
    if (!headerRef.current) return;

    const updateHeight = () => setHeaderHeight(headerRef.current.offsetHeight);
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(headerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!topBarRef.current) return;

    const updateHeight = () => setTopBarHeight(topBarRef.current.offsetHeight);
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(topBarRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (catalogOpen && categoryTree.length > 0 && !activeCategory) {
      setActiveCategory(categoryTree[0].id);
    }
  }, [catalogOpen, categoryTree, activeCategory]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setCatalogOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useBodyScrollLock(menuOpen || catalogOpen);

  const toggleCatalog = () => {
    setCatalogOpen((prev) => !prev);
    if (!catalogOpen && categoryTree.length > 0 && !activeCategory) {
      setActiveCategory(categoryTree[0].id);
    }
  };

  const closeMenus = () => {
    setCatalogOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      {isFixed && <div style={{ height: headerHeight }} />}
      <div
        ref={headerRef}
        className={`bg-white transition-transform duration-300 ${
          isFixed
            ? `fixed top-0 left-0 right-0 z-50 ${
                isVisible ? "translate-y-0" : "-translate-y-full"
              }`
            : "relative"
        }`}
      >
        <div
          ref={topBarRef}
          className="container mx-auto px-4 py-3 flex items-center justify-between relative"
        >
          <Link href="/" className="flex-shrink-0">
            <img
              src="/images/logo.svg"
              className="h-10 md:h-14 w-auto"
              alt={SITE_NAME}
            />
          </Link>

          <DesktopNav onCatalogToggle={toggleCatalog} />

          <div className="flex items-center gap-3 md:gap-5">
            <CartIcon />
            <button
              className="md:hidden text-black text-2xl"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>

          {catalogOpen && categoryTree.length > 0 && (
            <CatalogMegaMenu
              categories={safeCategories}
              categoryTree={categoryTree}
              activeCategory={activeCategory}
              onActiveCategoryChange={setActiveCategory}
              onLinkClick={() => setCatalogOpen(false)}
            />
          )}
        </div>

        <MobileMenu
          open={menuOpen}
          categories={safeCategories}
          categoryTree={categoryTree}
          catalogOpen={catalogOpen}
          onCatalogToggle={toggleCatalog}
          onLinkClick={closeMenus}
          maxHeight={`calc(100vh - ${topBarHeight}px)`}
        />
      </div>
    </>
  );
}