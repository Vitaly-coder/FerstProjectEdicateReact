import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GallerySkeleton from "@/components/gallary/GallerySkeleton";
import Sidebar from "../../components/cards-post/Sidebar";
import { sidebarDataDay4 } from "@/components/gallary/sidebarDay4"

type Card = {
  id: number;
  title: string;
  text: string;
  image: string;
};

const LIMIT = 30;

export default function Gallary() {
  const [cards, setCards] = useState<Card[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  let cancelled = false;
  const controller = new AbortController();

  async function load() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `http://localhost:5000/cards?_start=${(page - 1) * LIMIT}&_limit=${LIMIT}`,
        { signal: controller.signal }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data: Card[] = await res.json();
      if (cancelled) return;

      setCards((prev) => {
        const newCards = data.filter((c) => !prev.some((p) => p.id === c.id));
        return [...prev, ...newCards].sort((a, b) => a.id - b.id);
      });

      setHasMore(data.length === LIMIT);
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError((e as Error).message || "Не удалось загрузить данные");
        setHasMore(false);
      }
    } finally {
      if (!cancelled) setLoading(false);
    }
  }

  load();

  return () => {
    cancelled = true;
    controller.abort();
  };
}, [page]);


  const handleLoadMore = () => {
    if (loading || !hasMore) return;
    setPage((prev) => prev + 1);
  };

  return (
    <div className="page-grid">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Левая часть → main */}
        <main className="lg:col-span-2 space-y-6 min-w-0">
          <div className="flex justify-center">
            <h1 className="h1 bg-gradient-to-tl from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Галерея животных
            </h1>
          </div>

          {/* Вложенная сетка: галерея + дополнительный блок справа */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Галерея занимает 2 колонки */}
            <div className="lg:col-span-2 min-w-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {/* Первая загрузка → скелеты */}
                {loading && cards.length === 0 &&
                  Array.from({ length: 9 }).map((_, i) => (
                    <GallerySkeleton key={`skeleton-first-${i}`} />
                  ))}

                {/* Карточки */}
                {cards.map((item) => (
                  <motion.div
                    key={item.id}
                    className="relative overflow-hidden rounded-xl shadow-md bg-card p-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-40 object-cover rounded"
                    />
                    <h3 className="h3 mt-2">{item.title}</h3>
                    <p className="p">{item.text}</p>
                  </motion.div>
                ))}

                {/* Догрузка → несколько скелетов в конце сетки */}
                {loading && cards.length > 0 &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <GallerySkeleton key={`skeleton-more-${i}`} />
                  ))}
              </div>

              {/* Статус/ошибка */}
              {error && (
                <p className="p text-destructive mt-2">
                  Ошибка загрузки: {error}
                </p>
              )}

              <div className="flex justify-center mt-6">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loading || !hasMore}
                  className="px-4 py-2 rounded bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Загрузка..." : hasMore ? "Показать ещё" : "Больше нет"}
                </button>
              </div>
            </div>

            {/* Новый блок справа от галереи */}
            <div className="bg-card rounded-xl shadow-md p-4 min-w-0">
              <h2 className="h2 break-words text-balance leading-tight">
                Дополнительный блок
              </h2>
              <p className="p break-words">
                Здесь можно вывести описание галереи, фильтры, статистику или
                любую дополнительную информацию. Если текст будет длинным, он
                автоматически перенесётся и не выйдет за границы блока.
              </p>
            </div>
          </div>
        </main>

        {/* Сайдбар */}
         <Sidebar items={sidebarDataDay4} banner="video1Day3.png" color="text-purple-600" />
      </div>
    </div>
  );
}
