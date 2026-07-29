import React from "react";
import SearchBar from "../../search/SearchBar";

const TopHeader = ({ phone }) => {
  return (
    <div
      className="bg-repeat-x"
      style={{
        backgroundImage: "url('/images/union.png')",
        backgroundSize: "auto 100%",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 pt-2 pb-3 flex justify-between items-center gap-5 text-white">
        <div className="flex flex-shrink-0 items-center gap-2">
          <img src="/images/freeshipping.svg" alt="Доставка" />
          <span className="hidden text-sm sm:inline">Безкоштовна доставка</span>
        </div>
        <SearchBar />
        <a
          href={`tel:${phone}`}
          className="text-lg font-extrabold hidden md:block hover:text-blue-100"
        >
          {phone}
        </a>
      </div>
    </div>
  );
};

export default TopHeader;
