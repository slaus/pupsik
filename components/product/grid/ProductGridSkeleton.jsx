import ProductCardSkeleton from '../card/ProductCardSkeleton';

export default function ProductGridSkeleton({ count, view = 'grid' }) {
  const defaultCount = view === 'grid' ? 8 : 4;
  const itemsCount = count || defaultCount;

  return (
    <div className={`grid ${view === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'} gap-4`}>
      {Array.from({ length: itemsCount }).map((_, i) => (
        <ProductCardSkeleton key={i} view={view} />
      ))}
    </div>
  );
}