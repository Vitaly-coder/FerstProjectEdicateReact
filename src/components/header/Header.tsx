import { NavLink } from "react-router-dom"
import { useEffect, useState } from "react"
import HeaderSkeleton from "@/components/skeleton/HeaderSkeleton"

export default function Header() {
  const menu = ["Day1", "Day2", "Day3", "Day4", "Day5"]
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800) // имитация загрузки
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return <HeaderSkeleton />
  }

  return (
    <header className="w-full h-16 bg-neutral-900 border-b border-neutral-700 sticky top-0 z-50">
      <div className="container mx-auto h-full flex items-center justify-between px-6">
        <div className="font-bold text-xl text-white">Мой проект</div>

        <nav>
          <ul className="flex gap-3">
            {menu.map((item) => (
              <li key={item}>
                <NavLink
                  to={`/${item.toLowerCase()}`}
                  className={({ isActive }) =>
                    `inline-flex items-center px-4 py-2 rounded-md transition-colors
                     ${
                       isActive
                         ? "bg-neutral-700 text-white"
                         : "text-gray-300 hover:bg-neutral-700"
                     }`
                  }
                >
                  {item}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
