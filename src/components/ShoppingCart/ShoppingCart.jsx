import { useEffect, useState } from 'react';
import CartItem from '../CartItem/CartItem';
import Header from '../Header/Header';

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
        item.id === itemId ? updateItem[0] : item
      ),
    };
    localStorage.setItem('userCart', JSON.stringify(updatedCart));
    setUserCart(updatedCart);
  };

  return (
    <>
      <Header />
      {!userCart.cartItems || userCart.cartItems.length === 0 ? (
        <h3>No items on cart</h3>
      ) : (
        <div className="cart-wrapper">
          {userCart.cartItems.map((item) => {
            return (
              <CartItem item={item} formControl={formControl} key={item.id} />
            );
          })}
        </div>
      )}
    </>
  );
}
