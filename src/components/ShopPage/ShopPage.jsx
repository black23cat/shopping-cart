import { useEffect, useState } from 'react';
import Card from '../Card/Card';
import xIcon from '../../image/x-circle.png';
import Header from '../Header/Header';
import { Link } from 'react-router';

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
