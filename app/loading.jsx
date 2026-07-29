import ProductGridSkeleton from '@/components/product/grid/ProductGridSkeleton';

export default function Loading() {
  return (
    <div>
      <div className="text-3xl font-heading h-8 w-64 bg-gray-200 rounded animate-pulse mb-4"></div>
      <ProductGridSkeleton view="grid" />
    </div>
  );
}