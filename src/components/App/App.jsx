import { useEffect, useState } from 'react';
import FlashSale from '../FlashSale/FlashSale';
import Header from '../Header/Header';
import { useNavigate } from 'react-router';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({});
  const [loginError, setLoginError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const localUser = localStorage.getItem('user');
    if (!localUser) {
      const createUser = async () => {
        await fetch('https://fakestoreapi.com/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(user),
        })
          .then((response) => {
            if (!response.ok) {
              throw new Error('Failed to get user data');
            }
            return response.json();
          })
          .then((data) => {
            localStorage.setItem('user', data);
            setUser(data);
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
    setUser(localUser);
    setLoading(false);
  }, [user]);

  const redirectToShop = () => {
    navigate('/shop');
  };

  return (
    <main>
      <Header />
      <section className="homepage">
        {loading && <span>Fetching User data...</span>}
        {loginError && <span>Failed to get user data</span>}
        <FlashSale />
        <p>Browse more items</p>
        <button type="button" onClick={redirectToShop}>
          Go To Shop Page
        </button>
      </section>
    </main>
  );
}
