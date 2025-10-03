export default function HeaderSkeleton() {
  return (
    <header className="w-full h-16 bg-neutral-900 border-b border-neutral-700 sticky top-0 z-50 animate-pulse">
      <div className="container mx-auto h-full flex items-center justify-between px-6">
        {/* Логотип-заглушка */}
        <div className="w-32 h-6 bg-gray-600 rounded" />

        {/* Меню-заглушки */}
        <nav>
          <ul className="flex gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i}>
                <div className="w-20 h-8 bg-gray-600 rounded-md" />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
