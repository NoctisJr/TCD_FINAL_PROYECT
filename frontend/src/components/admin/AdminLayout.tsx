import { Outlet, Link, useLocation } from 'react-router-dom';
import styles from './AdminLayout.module.css';

export function AdminLayout() {
  const isMobile = window.innerWidth < 768;
  const location = useLocation();

  if (isMobile) {
    return (
      <div className={styles.mobileBlock}>
        <span className={styles.icon}>🖥️</span>
        <p>El panel de administración no está disponible en dispositivos móviles.</p>
        <p>Por favor, accede desde un computador.</p>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <h2 className={styles.sidebarTitle}>Administración</h2>
        <nav className={styles.menu}>
          <Link
            to="/administracion/agregar"
            className={`${styles.menuItem} ${location.pathname === '/administracion/agregar' ? styles.active : ''}`}
          >
            ➕ Agregar producto
          </Link>
          <Link
            to="/administracion/productos"
            className={`${styles.menuItem} ${location.pathname === '/administracion/productos' ? styles.active : ''}`}
          >
            📋 Lista de productos
          </Link>
        </nav>
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
