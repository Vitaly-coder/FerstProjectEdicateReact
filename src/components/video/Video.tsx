import { useState, useEffect, useRef } from "react"; 
// импортируем хуки React: useState (состояние), useEffect (эффекты), useRef (ссылка на DOM-элемент)

import "./Video.css"; 
// подключаем стили

export default function Video() { 
  // экспортируем компонент Video как основную функцию

  const [open, setOpen] = useState(false); 
  // open = состояние (открыт ли лайтбокс). По умолчанию false

  const [posterLoaded, setPosterLoaded] = useState(false); 
  // posterLoaded = состояние (загрузился ли постер). По умолчанию false

  const overlayRef = useRef<HTMLDivElement>(null); 
  // overlayRef — ссылка на div-обёртку лайтбокса. Нужно, чтобы отлавливать клики по фону

  // Эффект: закрывать лайтбокс по Esc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false); 
      // если нажата клавиша Escape → закрыть лайтбокс
    };
    document.addEventListener("keydown", onKeyDown); 
    // вешаем слушатель нажатий клавиш
    return () => document.removeEventListener("keydown", onKeyDown); 
    // убираем слушатель при размонтировании
  }, []);

  // Функция: закрывать лайтбокс по клику на фон
  const handleClickOverlay = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      // проверяем: клик именно по overlay, а не по видео внутри
      setOpen(false);
    }
  };

  return (
    <>
      {/* Превью видео с постером */}
      <section className="video-hero">
        {!posterLoaded && <div className="poster-skeleton" />} 
        {/* Скелетон показывается, пока постер не загрузился */}

        <img
          src="/video1Day3.png" 
          alt="Видео-превью"
          className={`poster ${posterLoaded ? "visible" : "hidden"}`} 
          // класс зависит от того, загрузился постер или нет
          onLoad={() => setPosterLoaded(true)} 
          // при загрузке картинки → отмечаем её как loaded
        />

        <button
          className="play-btn"
          aria-label="Play"
          onClick={() => setOpen(true)} 
          // клик по кнопке открывает лайтбокс
        >
          ▶
        </button>

        <div className="overlay">
          {/* Заголовок и описание поверх постера */}
          <h2 className="title">Заголовок видео</h2>
          <p className="desc">Краткое описание ролика или статьи</p>
        </div>
      </section>

      {/* Лайтбокс с видео */}
      {open && (
        <div
          ref={overlayRef}
          className="lightbox"
          onClick={handleClickOverlay} 
          // клики по overlay закрывают лайтбокс
        >
          <div className="lightbox-content">
            <video
              src="/video1Day3.mp4"
              controls 
              // отображаются стандартные кнопки (play, pause, звук и т.д.)
              autoPlay 
              // запускается сразу при открытии
              preload="metadata" 
              // загружаются только метаданные (длительность, постер)
              poster="/video1Day3.png"
              className="lightbox-video"
              playsInline 
              // запрет на автоматический fullscreen на мобильных
            />
          </div>
        </div>
      )}
    </>
  );
}
