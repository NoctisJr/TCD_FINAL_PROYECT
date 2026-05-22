import { Outlet } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.pageContent}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
