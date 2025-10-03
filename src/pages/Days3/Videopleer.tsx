import Video from "@/components/video/Video"
import CardsPhoto from "@/components/cards-photo/Cards-photo"
import TextP from "@/components/text-p/text-p"
import Sidebar from "@/components/cards-post/Sidebar"
import { sidebarDataDay3 } from "@/components/cards-post/sidebarDay3"


export default function Videopleer() {
  return (
    <div className="page-grid">
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Левая колонка */}
        <div className="lg:col-span-2 space-y-4">
          <Video />
          <CardsPhoto />
          <TextP />
        </div>

        {/* Правая колонка */}
        <aside className="space-y-4">
          <Sidebar items={sidebarDataDay3} banner="video1Day3.png" color="text-purple-600" />
        </aside>
      </section>
    </div>
  )
}
