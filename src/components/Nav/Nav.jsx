import { Link } from 'react-router';
import styles from './Nav.module.css';
import storeIcon from '../../image/store.png';
import cartIcon from '../../image/shopping-car.png';

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <Link className={styles['button-link']} to={'/shop'}>
        <img src={storeIcon} alt="shop page" width={'24px'} height={'24px'} />
      </Link>
      <Link className={styles['button-link']} to={'/cart'}>
        <img src={cartIcon} alt="shop page" width={'24px'} height={'24px'} />
      </Link>
    </nav>
  );
}
