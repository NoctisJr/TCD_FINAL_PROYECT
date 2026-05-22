import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>🌋</span>
          <div>
            <span className={styles.name}>CumbreLatam</span>
            <span className={styles.copy}>© 2026 Todos los derechos reservados</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
