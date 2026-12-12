import {products} from '../data/products';import ProductCard from './ProductCard';
const ids=['seller','pembukuan-hpp','anti-rugi','bank-hook'];
export default function Bestsellers(){return <section className="section"><h2>Produk Terlaris & Unggulan</h2><p className="sub">Pilihan utama untuk masalah paling sering: omzet, pembukuan, margin, dan konten. Tanpa klaim penjualan palsu.</p><div className="grid">{products.filter(p=>ids.includes(p.id)).map(p=><ProductCard key={p.id} p={p}/>)}</div></section>}
