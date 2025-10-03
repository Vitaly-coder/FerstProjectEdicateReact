// src/components/cards-product/ProductCard.tsx
import { motion } from "framer-motion"
import { useEffect, useState } from "react"


import Slider from "@/components/slider/Slider"
import { cards } from "@/components/card-youtube/cards"
import CenterPopover from "@/components/popover/CenterPopover"
import ProductCard  from "@/components/card-youtube/CardYoutube" // ✅ импортируем твой компонент
import Pagination from "@/components/pagination/Pagination"
import { CardSkeleton } from "@/components/skeleton/CardSkeleton"


const placeholders = ["video1Day3.png", "video1Day3.png", "video1Day3.png", "video1Day3.png"]

export default function Day2() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800) // имитация загрузки
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="page-grid">
      {/* Слайдер */}
      <section className="mb-12">
        <Slider />
      </section>

      {/* Заголовок */}
      <div className="flex justify-center mb-8">
        <h1 className="h1 bg-gradient-to-tl from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          Каталог продукции
        </h1>
      </div>

      {/* Сетка карточек (3 в ряд) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
          : cards.slice(0, 3).map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <ProductCard
                  id={i}
                  image={placeholders[i % placeholders.length]}
                  title={c.title}
                  description={c.text}
                >
                  <CenterPopover
                    buttonText="Подробнее"
                    title={c.details ?? c.title}
                    price={c.price ?? "—"}
                  />
                </ProductCard>
              </motion.div>
            ))}
      </section>

      {/* Пагинация */}
      <div className="flex justify-center mt-10">
        <Pagination />
      </div>
    </div>
  )
}