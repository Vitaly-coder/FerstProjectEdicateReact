import { useId } from "react";
import "./center-popover.css";

type CenterPopoverProps = {
  buttonText: string;
  title: string;
  price: string;
};

export default function CenterPopover({ buttonText, title, price }: CenterPopoverProps) {
  const pid = useId().replace(/:/g, "-"); // уникальный id для связи кнопки и поповера

  return (
    <>
      {/* Кнопка открытия */}
      <button
        popovertarget={pid}
        popovertargetaction="toggle"
        className="btn"
      >
        {buttonText}
      </button>

      {/* Нативный HTML Popover */}
      <div id={pid} popover="auto" className="cp-modal" role="dialog" aria-modal="true">
        {/* Кнопка закрытия */}
        <button
          popovertarget={pid}
          popovertargetaction="hide"
          className="cp-close"
          aria-label="Закрыть"
        >
          ✕
        </button>

        {/* Красный блок сверху */}
        <div className="cp-hero" />

        {/* Контент */}
        <div className="cp-body">
          <p className="cp-text">{title}</p>
          <div className="cp-price">{price}</div>
        </div>
      </div>
    </>
  );
}
