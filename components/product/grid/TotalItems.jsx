const TotalItems = ({ totalItems, startIndex, endIndex }) => {
  return (
    <>
      {totalItems > 0 && (
        <div className="text-sm text-gray-500 text-center mt-4">
          Показано {startIndex + 1}–{Math.min(endIndex, totalItems)} з{" "}
          {totalItems} товарів
        </div>
      )}
    </>
  );
};

export default TotalItems;
