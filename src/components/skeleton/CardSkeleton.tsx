import { Skeleton } from "./Skeleton";

export function CardSkeleton() {
  return (
    <div className="card" style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 }}>
      {/* место под изображение */}
      <div className="skeleton skeleton-aspect" style={{ width: "100%", marginBottom: 12 }} />

      {/* заголовок */}
      <Skeleton className="" />
      <div style={{ height: 20, width: "75%", marginBottom: 8 }} className="skeleton" />

      {/* 2 строки текста */}
      <div style={{ height: 16, width: "100%", marginBottom: 6 }} className="skeleton" />
      <div style={{ height: 16, width: "66%" }} className="skeleton" />
    </div>
  );
}
