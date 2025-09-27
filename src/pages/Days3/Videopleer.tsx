import Video from "@/components/video/Video";
import CardsPhoto from "@/components/cards-photo/Cards-photo";
import TextP from "@/components/text-p/text-p";
import CardsPost from "@/components/cards-post/Cards-post";


export default function Videopleer() {
  return (
    <main className="page-grid">
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Левая колонка */}
        <div className="lg:col-span-2 space-y-4">
          <Video />
          <CardsPhoto />
          <TextP />
        </div>

        {/* Правая колонка */}
        <aside className="space-y-4">
          <CardsPost />
          <CardsPost />
          <CardsPost />
        </aside>
      </section>
    </main>
  );
}