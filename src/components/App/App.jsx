import { useEffect, useState } from 'react';
import FlashSale from '../FlashSale/FlashSale';
import Header from '../Header/Header';
import { useNavigate } from 'react-router';
import styles from './App.module.css';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [loginError, setLoginError] = useState(false);
  const navigate = useNavigate();

  const redirectToShop = () => {
    navigate('/shop');
  };

  useEffect(() => {
    const localUserId = JSON.parse(localStorage.getItem('userId'));
    if (!localUserId) {
      const userData = {
        id: 1,
        username: 'stranger',
        email: 'stranger@email.com',
        password: 'stranger123',
      };
      const createUser = async () => {
        await fetch('https://fakestoreapi.com/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        })
          .then((response) => {
            if (!response.ok) {
              throw new Error('Failed to get user data');
            }
            return response.json();
          })
          .then((data) => {
            localStorage.setItem('userId', data.id);
            setUserId(data);
            setLoading(false);
          })
          .catch(() => {
            setLoginError(true);
            setLoading(false);
          });
      };
      createUser();
      return;
    }
    setUserId(localUserId);
    setLoading(false);
  }, [userId]);

  return (
    <main>
      <Header />
      <section className="homepage">
        {loading && <span>Fetching User data...</span>}
        {loginError && <span>Failed to get user data</span>}
        <FlashSale />
        <div className={styles['main-shop-redirect']}>
          <p>Browse more items on our store</p>
          <button type="button" onClick={redirectToShop}>
            Main Shop Page
          </button>
        </div>
      </section>
    </main>
  );
}
