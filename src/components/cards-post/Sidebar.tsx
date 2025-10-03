// src/components/sidebar/Sidebar.tsx
import CardsPost from "../cards-post/CardsPost"

export type SidebarItem = {
  id: number
  image: string
  alt: string
  text: string
}

type SidebarProps = {
  items: SidebarItem[]
  banner?: string
  color?: string
}

export default function Sidebar({ items, banner, color }: SidebarProps) {
  return (
    <aside className={`space-y-6 ${color ?? ""}`}>
      {banner && (
        <div>
          <img
            src={banner}
            alt="Баннер"
            className="w-full rounded-lg shadow-md object-cover"
          />
        </div>
      )}

      {items.map((item) => (
        <CardsPost
          key={item.id}
          image={item.image}
          alt={item.alt}
          text={item.text}
        />
      ))}
    </aside>
  )
}
