// src/pages/Days1/Day1.tsx
import Slider from "@/components/slider/Slider"
import CardYoutube from "../../components/card-youtube/CardYoutube"
import { motion } from "framer-motion"
import { products } from "../../components/card-youtube/products"

export default function Day1() {
  return (
    <div className="page-grid">
      {/* Слайдер */}
      <section className="mb-12">
        <Slider />
      </section>

      {/* Заголовок */}
      <div className="flex justify-center mb-8">
        <h1 className="h1 bg-gradient-to-tl from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          Наша продукция
        </h1>
      </div>

      {/* Сетка карточек */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <motion.div key={p.id}>
            <CardYoutube {...p} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
