import { Outlet } from 'react-router-dom';
import styles from './Layout.module.css';
import Nav from '../Nav/Nav.jsx';

export default function Layout() {
  return (
    <div className={styles.shell}>
      <Nav />
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} MJ Name</span>
      </footer>
    </div>
  );
}
