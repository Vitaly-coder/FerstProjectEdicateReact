export default function Header() {
  const menu = ["Day1", "Day2", "Day3", "Day4", "Day5"];

  return (
    <header className="w-full h-16 bg-neutral-900 border-b border-neutral-700 sticky top-0 z-50">
      <div className="container mx-auto h-full flex items-center justify-between px-50">
        {/* Логотип */}
        <div className="font-bold text-xl text-white tracking-wide">
          Мой проект
        </div>

        {/* Навигация */}
        <nav>
          <ul className="flex gap-3">
            {menu.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  className={`inline-flex items-center px-4 py-2 rounded-md border transition-colors
                    text-gray-300 border-transparent
                    hover:border-neutral-600 hover:bg-neutral-700 hover:text-white
                    ${i === 3 ? "bg-neutral-700 text-white border-neutral-600" : ""}
                  `}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
