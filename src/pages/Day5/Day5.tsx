import { motion } from "framer-motion"
import { useEffect, useState } from "react"

import { carrrds } from "@/components/card-youtube/carrrds"

import ProductCard from "@/components/card-youtube/CardYoutube"
import Sidebar from "../../components/cards-post/Sidebar"
import { CardSkeleton } from "@/components/skeleton/CardSkeleton"
import { sidebarDataDay5 } from "@/components/cards-post/sidebarDay5"
import BannerSkeleton from "@/components/skeleton/BannerSkeleton"
import SidebarSkeleton from "@/components/skeleton/SidebarSkeleton"

const bannerImages = [
  "video1Day3.png",
  "video1Day3.png",
  "video1Dawy3.png"
]

const placeholders = [
  "video1Day3.png",
  "video1Day3.png",
  "video1Day3.png",
  "video1Day3.png",
  "video1Day3.png"
]

export default function Day5() {
  const [loading, setLoading] = useState(true)
  const [activeBanner, setActiveBanner] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="page-grid">
      <section className="grid lg:grid-cols-4 gap-6">
        {/* Левая колонка → занимает 3/4 */}
        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <BannerSkeleton />
          ) : (
            <>
              {/* Переключатели баннера */}
              <div className="flex gap-4 justify-center">
                {bannerImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveBanner(i)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeBanner === i
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80"
                    }`}
                  >
                    Блок {i + 1}
                  </button>
                ))}
              </div>

              {/* Баннер */}
              <div className="w-full h-64 bg-gray-200 rounded-lg shadow-md overflow-hidden">
                <img
                  src={bannerImages[activeBanner]}
                  alt={`Баннер ${activeBanner + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </>
          )}

          {/* Сетка карточек (5 в ряд) */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {loading
              ? Array.from({ length: 10 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))
              : carrrds.slice(0, 10).map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <ProductCard
                      id={i}
                      image={placeholders[i % placeholders.length]}
                      title={c.title}
                      description={c.text}
                    />
                  </motion.div>
                ))}
          </section>
        </div>

        {/* Правая колонка → Sidebar (уже) */}
        <aside className="lg:col-span-1 w-full max-w-xs mx-auto">
          {loading ? (
            <SidebarSkeleton />
          ) : (
            <Sidebar
              items={sidebarDataDay5}
              banner="video1Day3.png"
              color="text-purple-600"
            />
          )}
        </aside>
      </section>
    </div>
  )
}
