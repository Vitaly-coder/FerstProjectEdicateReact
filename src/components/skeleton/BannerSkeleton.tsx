export default function BannerSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Кнопки */}
      <div className="flex gap-4 justify-center">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="w-20 h-8 bg-gray-300 dark:bg-gray-700 rounded-md"
          />
        ))}
      </div>

      {/* Баннер */}
      <div className="w-full h-64 bg-gray-300 dark:bg-gray-700 rounded-lg shadow-md" />
    </div>
  )
}
