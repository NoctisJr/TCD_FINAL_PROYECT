import { useRandomProducts } from '../../hooks/useProducts';
import { ProductCard } from '../product/ProductCard';
import styles from './ProductGrid.module.css';

export function ProductGrid() {
  const { products, loading, error } = useRandomProducts();

  if (loading) return <div className={styles.state}>Cargando tours...</div>;
  if (error) return <div className={styles.state}>{error}</div>;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Tours Recomendados</h2>
        <div className={styles.grid}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
