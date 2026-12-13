import { rp } from '../data/products';

export default function ProductCard({ p }) {
  const detail = `#/produk/${p.id}`;
  return (
    <article className="product-card">
      <a className="cover-wrap" href={detail} aria-label={`Lihat produk ${p.title}`}>
        <img src={p.img} alt={p.title} loading="lazy" />
        <span className="badge">{p.tag}</span>
      </a>
      <div className="card-body">
        <small>{p.cat}</small>
        <h3><a href={detail}>{p.title}</a></h3>
        <p>{p.desc}</p>
        <div className="price"><s>{rp(p.was)}</s><strong>{rp(p.price)}</strong></div>
        <a className="btn-view" href={detail}>Lihat Produk</a>
      </div>
    </article>
  );
}
