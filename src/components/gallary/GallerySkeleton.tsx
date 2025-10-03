export default function GallerySkeleton() {
  return (
    <div className="relative overflow-hidden rounded-xl shadow-md bg-gray-200 animate-pulse p-4">
      <div className="w-full h-40 bg-gray-300 rounded" />
      <div className="h-4 bg-gray-300 rounded mt-2 w-3/4" />
      <div className="h-3 bg-gray-300 rounded mt-1 w-5/6" />
    </div>
  );
}
