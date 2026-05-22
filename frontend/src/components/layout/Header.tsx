import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import styles from './Header.module.css';

export function Header() {
  const { user, logout, isAuthenticated } = useUser();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowMenu(false);
  };

  const getInitials = (name: string, lastname: string) =>
    `${name.charAt(0)}${lastname.charAt(0)}`.toUpperCase();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logo}>🌋</span>
          <div>
            <span className={styles.name}>CumbreLatam</span>
            <span className={styles.tagline}>Tours a volcanes de Latinoamérica</span>
          </div>
        </Link>
        <nav className={styles.nav}>
          {isAuthenticated && user ? (
            <div className={styles.avatarContainer}>
              <div
                className={styles.avatar}
                onClick={() => setShowMenu(!showMenu)}
              >
                <span className={styles.initials}>
                  {getInitials(user.name, user.lastname)}
                </span>
              </div>
              {showMenu && (
                <div className={styles.menu}>
                  <button onClick={() => navigate('/mi-cuenta')} className={styles.menuItem}>
                    Mi cuenta
                  </button>
                  {user.role === 'ADMIN' && (
                    <button onClick={() => navigate('/administracion')} className={styles.menuItem}>
                      Administración
                    </button>
                  )}
                  <button onClick={handleLogout} className={styles.menuItem}>
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/registro" className={styles.btnOutline}>
                Crear cuenta
              </Link>
              <Link to="/login" className={styles.btnPrimary}>
                Iniciar sesión
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
