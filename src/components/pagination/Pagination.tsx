import "./pagination.css";

export default function Pagination() {
  return (
    <nav aria-label="Pagination" className="pagination-nav">
      <ul className="pagination">
        <li>
          <a href="?page=1" aria-label="Previous page">«</a>
        </li>
        <li><a href="?page=1" aria-current="page">1</a></li>
        <li><a href="?page=2">2</a></li>
        <li><a href="?page=3">3</a></li>
        <li><span aria-hidden="true">…</span></li>
        <li><a href="?page=10">10</a></li>
        <li>
          <a href="?page=2" aria-label="Next page">»</a>
        </li>
      </ul>
    </nav>
  );
}
