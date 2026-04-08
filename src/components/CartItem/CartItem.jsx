import incrementQty from '../../image/plus.png';
import decrementQty from '../../image/minus.png';
import deleteIcon from '../../image/delete.png';

export default function CartItem({ item, formControl }) {
  const quantity = item.quantity;
  const handleOnchange = (e) => {
    const value = Number(e.target.value);
    if (value < 1) {
      return formControl(e, item.id, 'delete');
    }
    formControl(e, item.id, 'updateQuantity');
  };

  return (
    <div className="cart-item" data-testid="cart-item">
      <img src={item.image} alt="Product Preview" />
      <h4>{item.title}</h4>
      <form onSubmit={(e) => formControl(e, item.id, 'delete')}>
        <p>
          <button
            type="button"
            onClick={(e) => formControl(e, item.id, 'decrement', quantity - 1)}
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
            onChange={handleOnchange}
          />
        </p>{' '}
        <p>
          <button
            type="button"
            onClick={(e) => formControl(e, item.id, 'increment', quantity + 1)}
          >
            <img src={incrementQty} alt="Increment Quantity" />
          </button>
        </p>
        <p>
          <button type="submit">
            <img src={deleteIcon} alt="Delete from cart" />
          </button>
        </p>
      </form>
    </div>
  );
}
