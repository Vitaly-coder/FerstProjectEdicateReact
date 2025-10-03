import "./style.css";

export default function Slider() {
  return (
    <section className="hero">
      <button className="nav prev">‹</button>
      <div className="slides">
        <div className="dot-row">
          <span className="dot" />
          <span className="dot active" />
          <span className="dot" />
        </div>
      </div>
      <button className="nav next">›</button>
    </section>
  );
}
