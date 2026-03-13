import { useState } from 'react';
import addToCartIcon from '../../image/cart-plus.svg';
import incrementQty from '../../image/plus-circle.svg';
import decrementQty from '../../image/minus-circle.svg';

export default function Card({ item }) {
  const [quantity, setQuantity] = useState(1);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('example.com', { method: 'POST' });
  };
  return (
    <div className="card">
      <img src={item.image} alt="Product Preview" />
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <form onSubmit={handleSubmit}>
        <p>
          <button onClick={handleDecrementQty} disabled={quantity === 1}>
            <img src={decrementQty} alt="Decrement Quantity" />
          </button>
        </p>
        <p>
          <label htmlFor="quantity">Qty : </label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            min={0}
            onChange={handleQuantityChange}
          />
        </p>{' '}
        <p>
          <button onClick={handleIncrementQty}>
            <img src={incrementQty} alt="Increment Quantity" />
          </button>
        </p>
        <p>
          <button type="submit">
            <img src={addToCartIcon} alt="Add to cart" />
          </button>
        </p>
      </form>
    </div>
  );
}
