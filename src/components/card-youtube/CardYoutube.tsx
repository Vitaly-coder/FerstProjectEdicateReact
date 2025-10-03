// src/components/cards-product/ProductCard.tsx
import { motion } from "framer-motion"
import CustomButton from "@/components/ui/CustomButton"
import CardText from "./CardText" // ✅ импортируем твой компонент

export type Product = {
  id: number
  image: string
  title: string
  description: string
  children?: React.ReactNode   // ✅ теперь корректный пропс
   className?: string 
}

export default function ProductCard({ image, title, description }: Product) {
  return (
    <motion.div
      className="rounded-xl shadow-md bg-card overflow-hidden flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Картинка */}
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      {/* Контент */}
      <div className="p-4 flex flex-col flex-1">
        <CardText title={title} description={description} /> {/* ✅ используем готовый компонент */}
        <div className="mt-4">
          <CustomButton>В корзину</CustomButton>
        </div>
      </div>
    </motion.div>
  )
}
