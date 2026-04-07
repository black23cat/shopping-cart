import { useEffect, useState } from 'react';
import addToCartIcon from '../../image/add-to-cart.png';
import incrementQty from '../../image/plus.png';
import decrementQty from '../../image/minus.png';
import deleteItemIcon from '../../image/delete.png';

export default function Card({ item, type = 'shop', handleDelete }) {
  const [quantity, setQuantity] = useState(type === 'shop' ? 1 : item.quantity);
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
        })
      );
      setCartSucccess(true);
      return;
    }
    const existedItem = userCart.cartItems.filter(
      (cartItem) => cartItem.id === item.id
    );
    if (existedItem.length > 0) {
      existedItem[0].quantity += qty;
      const updatedShoppingCart = userCart.cartItems.map((cartItem) =>
        cartItem.id === existedItem[0].id ? existedItem[0] : cartItem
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

  if (type !== 'shop' && type !== 'cart') {
    return <h1>Unexpected Error has occured</h1>;
  }

  return (
    <div className="card">
      {cartSuccess && <span>Added to cart</span>}
      {error && <span>Failed to add item to cart</span>}
      <img src={item.image} alt="Product Preview" />
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <form
        onSubmit={
          type === 'shop'
            ? (e) => handleSubmit(e, item, quantity)
            : handleDelete
        }
      >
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
          <label htmlFor="quantity">Qty : </label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            min={1}
            onChange={handleQuantityChange}
          />
        </p>{' '}
        <p>
          <button type="button" onClick={handleIncrementQty}>
            <img src={incrementQty} alt="Increment Quantity" />
          </button>
        </p>
        <p>
          {type === 'shop' ? (
            <button type="submit">
              <img src={addToCartIcon} alt="Add to cart" />
            </button>
          ) : (
            <button type="submit">
              <img src={deleteItemIcon} alt="Delete from cart" />
            </button>
          )}
        </p>
      </form>
    </div>
  );
}
