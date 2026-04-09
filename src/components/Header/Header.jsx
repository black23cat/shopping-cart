import Nav from '../Nav/Nav';
import { Link } from 'react-router';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles['header-wrapper']}>
        <div className={styles['icon-wrapper']}>
          <Link to={'/'}>
            <h1>odinshop</h1>
          </Link>
        </div>
        <Nav />
      </div>
    </header>
  );
}
