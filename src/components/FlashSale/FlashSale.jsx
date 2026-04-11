import { useEffect, useState } from 'react';
import Card from '../Card/Card';
import xIcon from '../../image/x-circle.png';
import fireIcon from '../../image/fire.png';
import styles from './FlashSale.module.css';
import CardLoading from '../CardLoading/CardLoading';

export default function FlashSale() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [flashSaleItems, setFlashSaleItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const responses = await Promise.all([
          fetch('https://fakestoreapi.com/products/1'),
          fetch('https://fakestoreapi.com/products/2'),
          fetch('https://fakestoreapi.com/products/3'),
          fetch('https://fakestoreapi.com/products/4'),
        ]);
        const results = await Promise.all(
          responses.map((response) => response.json()),
        );
        setFlashSaleItems(results);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  return (
    <div className={styles['flash-sale']}>
      <h3>
        <span>
          <img src={fireIcon} alt="" width={'20px'} />
        </span>
        Flash Sale
      </h3>
      <div className={styles.splitter}></div>
      {error && !loading && (
        <div className="error" data-testid="error">
          <img src={xIcon} alt="" />
          <p>Oopss looks like there's a problem getting data from server</p>
        </div>
      )}
      {loading ? (
        <div className={styles['items-wrapper']}>
          <CardLoading count={4} />
        </div>
      ) : !error && !loading ? (
        <div className={styles['items-wrapper']}>
          {' '}
          {flashSaleItems.map((item) => {
            return <Card key={item.id} item={item} />;
          })}{' '}
        </div>
      ) : (
        ''
      )}
    </div>
  );
}
