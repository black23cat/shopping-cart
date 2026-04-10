import { useEffect, useState } from 'react';
import addToCartIcon from '../../image/add-to-cart.png';
import incrementQty from '../../image/plus.png';
import decrementQty from '../../image/minus.png';
import styles from './Card.module.css';

export default function Card({ item }) {
  const [quantity, setQuantity] = useState(1);
  const [cartSuccess, setCartSucccess] = useState(false);
  const [error, setError] = useState(false);

  const handleQuantityChange = (e) => {
    const value = Number(e.target.value);
    if (value < 1) {
      return;
    }
    setQuantity(value);
  };
  const handleIncrementQty = () => {
    setQuantity(quantity + 1);
  };
  const handleDecrementQty = () => {
    if (quantity === 1) {
      return;
    }
    setQuantity(quantity - 1);
  };

  const handleSubmit = (e, item, qty) => {
    e.preventDefault();
    const userId = JSON.parse(localStorage.getItem('userId'));
    const userCart = JSON.parse(localStorage.getItem('userCart'));
    if (userId === null) {
      return setError(true);
    }
    if (userCart === null) {
      localStorage.setItem(
        'userCart',
        JSON.stringify({
          id: crypto.randomUUID(),
          userId: userId,
          cartItems: [{ ...item, quantity: qty }],
        }),
      );
      setCartSucccess(true);
      return;
    }
    const existedItem = userCart.cartItems.filter(
      (cartItem) => cartItem.id === item.id,
    );
    if (existedItem.length > 0) {
      existedItem[0].quantity += qty;
      const updatedShoppingCart = userCart.cartItems.map((cartItem) =>
        cartItem.id === existedItem[0].id ? existedItem[0] : cartItem,
      );
      userCart.cartItems = updatedShoppingCart;
      localStorage.setItem('userCart', JSON.stringify(userCart));
      setCartSucccess(true);
      return;
    }
    const updateItem = { ...item, quantity: qty };
    const updatedCart = [...userCart.cartItems, updateItem];
    userCart.cartItems = updatedCart;
    localStorage.setItem('userCart', JSON.stringify(userCart));
    setCartSucccess(true);
    return;
  };

  useEffect(() => {
    const timeout = setInterval(() => {
      setError(false);
      setCartSucccess(false);
    }, 1000);
    return () => clearTimeout(timeout);
  });

  return (
    <div className={styles.card}>
      {cartSuccess && <span>Added to cart</span>}
      {error && <span>Failed to add item to cart</span>}
      <div className={styles['image-wrapper']}>
        <img src={item.image} alt="Product Preview" />
      </div>
      <div className={styles.details}>
        <h4>{item.title}</h4>
        <form onSubmit={(e) => handleSubmit(e, item, quantity)}>
          <div className={styles['quantity-control']}>
            <p>
              <button
                type="button"
                onClick={handleDecrementQty}
                disabled={quantity === 1}
              >
                <img src={decrementQty} alt="Decrement Quantity" />
              </button>
            </p>
            <p>
              <input
                type="number"
                id="quantity"
                value={quantity}
                min={1}
                onChange={handleQuantityChange}
                onWheel={(e) => e.target.blur()}
              />
            </p>{' '}
            <p>
              <button type="button" onClick={handleIncrementQty}>
                <img src={incrementQty} alt="Increment Quantity" />
              </button>
            </p>
          </div>
          <p>
            {' '}
            <div
              style={{ '--rating': item.rating.rate }}
              className={styles['clip-star']}
            ></div>
            <p>
              <em>{`${item.rating.rate} (${item.rating.count})`}</em>
            </p>
          </p>
          <p>
            <button type="submit">
              <img src={addToCartIcon} alt="Add to cart" />
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
