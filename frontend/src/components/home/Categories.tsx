import styles from './Categories.module.css';

const CATEGORIES = ['Volcanes Activos', 'Alta Dificultad', 'Eco-Tours', 'Familiar', 'Expediciones'];

export function Categories() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Categorías</h2>
        <div className={styles.chips}>
          {CATEGORIES.map(cat => (
            <button key={cat} className={styles.chip}>{cat}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
