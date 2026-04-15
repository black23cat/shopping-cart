import incrementQty from '../../image/plus.png';
import decrementQty from '../../image/minus.png';
import deleteIcon from '../../image/delete.png';
import styles from './CartItem.module.css';

export default function CartItem({ item, formControl }) {
  const quantity = item.quantity;
  const handleOnchange = (e) => {
    const value = Number(e.target.value);
    if (value < 1) {
      return formControl(e, item.id, 'delete');
    }
    formControl(e, item.id, 'updateQuantity');
  };
  const usdToIdr = 17122;

  return (
    <div className={styles['cart-item']} data-testid="cart-item">
      <img src={item.image} alt="Product Preview" />
      <div>
        <p>{item.title}</p>
        <p>
          <em>
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
            }).format(usdToIdr * item.price)}{' '}
            x {item.quantity} Pcs
          </em>
        </p>
      </div>
      <form onSubmit={(e) => formControl(e, item.id, 'delete')}>
        <div className={styles['quantity-controls']}>
          <p>
            <button
              type="button"
              onClick={(e) =>
                formControl(e, item.id, 'decrement', quantity - 1)
              }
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
              onChange={handleOnchange}
            />
          </p>{' '}
          <p>
            <button
              type="button"
              onClick={(e) =>
                formControl(e, item.id, 'increment', quantity + 1)
              }
            >
              <img src={incrementQty} alt="Increment Quantity" />
            </button>
          </p>
        </div>
        <button type="submit">
          <img src={deleteIcon} alt="Delete from cart" />
        </button>
      </form>
    </div>
  );
}
