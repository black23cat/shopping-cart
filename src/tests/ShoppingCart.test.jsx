import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import ShoppingCart from '../components/ShoppingCart/ShoppingCart';
import mockItems from '../data/data';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';

const items = mockItems.map((item) => {
  return { ...item, quantity: 5 };
});
const userCart = {
  id: 0,
  userId: 1,
  cartItems: items,
};

let originalLocalStorage;

beforeEach(() => {
  originalLocalStorage = globalThis.localStorage;
  globalThis.localStorage = {
    store: {},
    getItem(key) {
      return this.store[key] ?? null;
    },
    setItem(key, value) {
      this.store[key] = value;
    },
    removeItem(key) {
      delete this.store[key];
    },
    clear() {
      this.store = {};
    },
  };
});

afterEach(() => {
  globalThis.localStorage = originalLocalStorage;
});

describe('Render Shopping Cart page', () => {
  it('Render empty cart', () => {
    render(
      <MemoryRouter>
        <ShoppingCart />
      </MemoryRouter>,
    );
    const cartItems = screen.getByText('No items on cart');

    expect(cartItems).toBeInTheDocument();
  });

  it('Render correct ammount of cart items', async () => {
    localStorage.setItem('userId', userCart.id);
    localStorage.setItem('userCart', JSON.stringify(userCart));
    render(
      <MemoryRouter>
        <ShoppingCart />
      </MemoryRouter>,
    );
    const cartItems = screen.getAllByTestId('cart-item');

    expect(cartItems.length).toEqual(4);
  });
});

describe('Card button working correctly', () => {
  it('Delete items on cart', async () => {
    const user = userEvent.setup();
    localStorage.setItem('userId', userCart.id);
    localStorage.setItem('userCart', JSON.stringify(userCart));
    render(
      <MemoryRouter>
        <ShoppingCart />
      </MemoryRouter>,
    );
    const deleteItems = screen.getAllByAltText('Delete from cart');
    await user.click(deleteItems[0]);

    const items = screen.getAllByAltText('Delete from cart');
    expect(items.length).toEqual(3);
  });

  it('Should increment/decrement items on cart', async () => {
    const user = userEvent.setup();
    const cart = { ...userCart };
    cart.cartItems = [];
    cart.cartItems.push(userCart.cartItems[0]);

    localStorage.setItem('userId', userCart.id);
    localStorage.setItem('userCart', JSON.stringify(cart));
    render(
      <MemoryRouter>
        <ShoppingCart />
      </MemoryRouter>,
    );

    const decrementBtn = screen.getAllByAltText('Decrement Quantity');
    const incrementBtn = screen.getAllByAltText('Increment Quantity');

    await user.click(decrementBtn[0]);
    await user.click(decrementBtn[0]);

    const decrementQuantity = screen.getByDisplayValue('3');
    expect(decrementQuantity).toBeInTheDocument();

    await user.click(incrementBtn[0]);
    const incrementQuantity = screen.getByDisplayValue('4');
    expect(incrementQuantity).toBeInTheDocument();
  });
});
