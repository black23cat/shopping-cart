import { useEffect, useState } from 'react';
import Card from '../Card/Card';
import xIcon from '../../image/x-circle.png';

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
    <div className="flash-sale">
      {loading && <div className="spinner" data-testid="spinner"></div>}
      {error && !loading && (
        <div className="error" data-testid="error">
          <img src={xIcon} alt="" />
          <p>Oopss looks like there's a problem getting data from server</p>
        </div>
      )}
      {!error &&
        !loading &&
        flashSaleItems.map((item) => {
          return <Card key={item.id} item={item} />;
        })}
    </div>
  );
}
