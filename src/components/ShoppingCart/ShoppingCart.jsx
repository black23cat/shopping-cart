import { useEffect, useState } from 'react';
import CartItem from '../CartItem/CartItem';
import Header from '../Header/Header';
import styles from './ShoppingCart.module.css';

export default function ShoppingCart() {
  const [userCart, setUserCart] = useState({});

  useEffect(() => {
    const userCart = JSON.parse(localStorage.getItem('userCart'));
    if (userCart === null) {
      return;
    }
    setUserCart(userCart);
  }, []);

  const deleteItem = (itemId) => {
    const updatedCart = {
      ...userCart,
      cartItems: userCart.cartItems.filter((item) => item.id !== itemId),
    };
    localStorage.setItem('userCart', JSON.stringify(updatedCart));
    setUserCart(updatedCart);
  };

  const formControl = (e, itemId, action, qty = 0) => {
    e.preventDefault();
    if (action === 'delete') {
      deleteItem(itemId);
      return;
    }
    if (action === 'decrement' && qty < 1) {
      deleteItem(itemId);
      return;
    }
    const updateItem = userCart.cartItems.filter((item) => item.id === itemId);
    if (action === 'updateQuantity') {
      const value = Number(e.target.value);
      updateItem[0].quantity = value;
    }
    if (action === 'decrement') {
      updateItem[0].quantity -= 1;
    }
    if (action === 'increment') {
      updateItem[0].quantity += 1;
    }
    const updatedCart = {
      ...userCart,
      cartItems: userCart.cartItems.filter((item) =>
        item.id === itemId ? updateItem[0] : item,
      ),
    };
    localStorage.setItem('userCart', JSON.stringify(updatedCart));
    setUserCart(updatedCart);
  };

  let totalPrice;
  if (userCart.userId) {
    const usdToIdr = 17122;
    totalPrice = userCart.cartItems
      .map((item) => {
        return item.quantity * (item.price * usdToIdr);
      })
      .reduce((acc, curr) => acc + curr, 0);
  }

  return (
    <>
      <Header />
      <section className={styles.cart}>
        <div className={styles['items-wrapper']}>
          {!userCart.cartItems || userCart.cartItems.length === 0 ? (
            <h3>No items on cart</h3>
          ) : (
            userCart.cartItems.map((item) => {
              return (
                <CartItem item={item} formControl={formControl} key={item.id} />
              );
            })
          )}
        </div>
        {userCart.cartItems && userCart.cartItems.length > 0 && (
          <div className={styles.total}>
            Total :{' '}
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
            }).format(totalPrice)}
          </div>
        )}
      </section>
    </>
  );
}
