import { useState, useEffect } from "react";
import { motion } from "framer-motion";

type Card = {
  id: number;
  title: string;
  text: string;
  image: string;
};

export default function Gallary() {
  const [cards, setCards] = useState<Card[]>([]);
  const [page, setPage] = useState(1);

useEffect(() => {
  fetch(`http://localhost:5000/cards?_page=${page}&_limit=30`)
    .then((res) => res.json())
    .then((data: Card[]) => {
      setCards((prev) => {
        const newCards = data.filter((c) => !prev.some((p) => p.id === c.id));
        // сортируем по id как числу
        return [...prev, ...newCards].sort((a, b) => a.id - b.id);
      });
    });
}, [page]);


  return (
    <div className="page-grid">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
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
  {/* Заголовок → используем глобальный .h3 */}
  <h3 className="h3 mt-2">{item.title}</h3>
  {/* Текст → используем глобальный .p */}
  <p className="p">{item.text}</p>
</motion.div>

        ))}
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Показать ещё
        </button>
      </div>
    </div>
  );
}
