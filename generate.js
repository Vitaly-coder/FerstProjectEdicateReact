import { writeFileSync } from "fs";

const cards = [];

for (let i = 1; i <= 2000; i++) {
  cards.push({
  id: i,
  title: `Карточка ${i}`,
  text: `Описание для карточки номер ${i}`,
  image: "/video1Day3.png"
});
}

const data = { cards };

writeFileSync("db.json", JSON.stringify(data, null, 2), "utf-8");

console.log("✅ db.json создан с 2000 карточками (все с одной картинкой)!");
