import { useEffect, useState } from 'react';
import Card from '../Card/Card';
import xIcon from '../../image/x-circle.png';
import Header from '../Header/Header';

export default function ShopPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [items, setItems] = useState([]);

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

  return (
    <>
      <Header />
      <div className="card-container">
        {loading && <div className="spinner" data-testid="spinner"></div>}
        {error && !loading && (
          <div className="error" data-testid="error">
            <img src={xIcon} alt="" />
            <p>Oopss looks like there's a problem getting data from server</p>
          </div>
        )}
        {!error &&
          !loading &&
          items.map((item) => {
            return <Card key={item.id} item={item} />;
          })}
      </div>
    </>
  );
}
