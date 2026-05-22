import { useState } from 'react';
import styles from './SearchBar.module.css';

export function SearchBar() {
  const [value, setValue] = useState('');

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Encuentra tu próxima cumbre</h1>
        <p className={styles.subtitle}>Explora volcanes activos y rutas épicas en toda Latinoamérica</p>
        <div className={styles.inputWrapper}>
          <span className={styles.icon}>🔍</span>
          <input
            className={styles.input}
            type="text"
            placeholder="Buscar volcán, país o dificultad..."
            value={value}
            onChange={e => setValue(e.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
