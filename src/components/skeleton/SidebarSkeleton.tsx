export default function SidebarSkeleton() {
  return (
    <aside className="space-y-6 animate-pulse">
      {/* Баннер */}
      <div className="w-full h-40 bg-gray-300 dark:bg-gray-700 rounded-lg shadow-md" />

      {/* Карточки-плейсхолдеры */}
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="flex gap-4">
          <div className="w-16 h-16 bg-gray-300 dark:bg-gray-700 rounded-md" />
          <div className="flex-1 space-y-2">
            <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
            <div className="w-1/2 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
          </div>
        </div>
      ))}
    </aside>
  )
}
