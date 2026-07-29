import ProductGridSkeleton from '@/components/product/grid/ProductGridSkeleton';

export default function KatalogLoading() {
  return (
    <div>
      <div className="text-sm text-gray-600 h-6 w-48 bg-gray-200 rounded animate-pulse mb-4"></div>
      <div className="text-3xl font-heading h-8 w-64 bg-gray-200 rounded animate-pulse mb-4"></div>
      <ProductGridSkeleton view="grid" />
    </div>
  );
}