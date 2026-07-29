"use client";

import { useState, useLayoutEffect, useRef } from "react";
import TopHeader from "./header/TopHeader";
import BottomHeader from "./header/BottomHeader";
import ScrollToTopButton from "../ui/ScrollToTopButton";

export default function Header({ phone, categories }) {
  const topHeaderRef = useRef(null);
  const [topHeaderHeight, setTopHeaderHeight] = useState(0);

  useLayoutEffect(() => {
    if (!topHeaderRef.current) return;

    const updateHeight = () =>
      setTopHeaderHeight(topHeaderRef.current.offsetHeight);
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(topHeaderRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <header className="bg-white shadow-sm">
      <div ref={topHeaderRef}>
        <TopHeader phone={phone} />
      </div>
      <BottomHeader categories={categories} stickyThreshold={topHeaderHeight} />
      <ScrollToTopButton />
    </header>
  );
}
