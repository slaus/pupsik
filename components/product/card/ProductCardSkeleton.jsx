export default function ProductCardSkeleton({ view = 'grid' }) {
  return (
    <div className={`animate-pulse ${view === 'list' ? 'flex flex-row gap-4 p-4 border rounded-xl' : 'flex flex-col p-4 border rounded-xl'}`}>
      <div className={`${view === 'list' ? 'w-1/5 aspect-square' : 'w-full aspect-square'} bg-gray-200 rounded-xl`}></div>
      <div className={`${view === 'list' ? 'flex-1' : 'mt-4'} space-y-2`}>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
      </div>
    </div>
  );
}