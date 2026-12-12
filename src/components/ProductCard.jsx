import {rp} from '../data/products';
export default function ProductCard({p}){
 return <article className="product-card">
  <div className="cover-wrap"><img src={p.img} alt={p.title} loading="lazy"/><span className="badge">{p.tag}</span></div>
  <div className="card-body"><small>{p.cat}</small><h3>{p.title}</h3><p>{p.desc}</p>
  <div className="price"><s>{rp(p.was)}</s><strong>{rp(p.price)}</strong></div>
  <div className="card-actions"><a className="btn-outline" href={p.link} target="_blank" rel="noreferrer">Lihat Detail</a><a className="btn-buy" href={p.link} target="_blank" rel="noreferrer">Beli di Lynk</a></div></div>
 </article>
}
