export default function Pagination({ totalItems, itemsPerPage, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return null;

  const maxVisible = 3;

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const getPages = () => {
    const pages = [];
    const half = Math.floor(maxVisible / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, currentPage + half);

    if (end - start + 1 < maxVisible) {
      if (start === 1) {
        end = Math.min(totalPages, start + maxVisible - 1);
      } else if (end === totalPages) {
        start = Math.max(1, end - maxVisible + 1);
      }
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <div className="flex justify-center items-center gap-2 mt-6 flex-wrap text-sm">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-[45px] h-[45px] flex justify-center items-center border rounded-[50%] disabled:opacity-50 hover:bg-gray-100"
      >
        <img src="/images/previous.svg" alt="Попередня сторінка" />
      </button>

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={`dots-${index}`} className="px-2 py-2 text-gray-500">…</span>
        ) : (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-[45px] h-[45px] flex justify-center items-center border rounded-[50%] ${
              page === currentPage
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-[45px] h-[45px] flex justify-center items-center border rounded-[50%] disabled:opacity-50 hover:bg-gray-100"
      >
        <img src="/images/next.svg" alt="Наступна сторінка" />
      </button>
    </div>
  );
}