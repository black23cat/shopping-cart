import { useEffect, useState } from 'react';
import Card from '../Card/Card';
import xIcon from '../../image/x-circle.png';
import Header from '../Header/Header';
import { Link } from 'react-router';
import styles from './ShopPage.module.css';
import CardLoading from '../CardLoading/CardLoading';
import shopIcon from '../../image/store.png';

export default function ShopPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [items, setItems] = useState([]);
  const userId = JSON.parse(localStorage.getItem('userId'));

  useEffect(() => {
    const fetchItems = async () => {
      await fetch('https://fakestoreapi.com/products/')
        .then((response) => response.json())
        .then((results) => setItems(results))
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    };
    fetchItems();
  }, []);

  if (userId === null) {
    return (
      <>
        <h3>Oops, looks like theres an error while getting user details.</h3>
        <Link to={'/'}>Go to Index Page</Link>
      </>
    );
  }

  return (
    <>
      <Header />
      <section>
        <div className={styles['shop-page']}>
          <h3>
            <span>
              <img src={shopIcon} alt="" width={'20px'} />
            </span>
            Shop
          </h3>
          <div className={styles.splitter}></div>
          {error && !loading && (
            <div className="error" data-testid="error">
              <img src={xIcon} alt="" />
              <p>Oopss looks like there's a problem getting data from server</p>
            </div>
          )}
          <div className={styles['items-wrapper']}>
            {loading ? (
              <CardLoading count={20} />
            ) : !error && !loading ? (
              items.map((item) => {
                return <Card key={item.id} item={item} />;
              })
            ) : (
              ''
            )}
          </div>
        </div>
      </section>
    </>
  );
}
