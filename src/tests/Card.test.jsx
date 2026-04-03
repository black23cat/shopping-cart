import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../components/Card/Card';
import userEvent from '@testing-library/user-event';
import mockItems from '../data/data';

// Setup props
const mockItem = { ...mockItems[0], quantity: 5 };

let originalLocalStorage;

beforeEach(() => {
  globalThis.fetch = vi.fn(() => {
    return Promise.resolve({
      json: () => Promise.resolve(mockItem),
    });
  });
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

describe('Render card component', () => {
  it('Render product name, image and description.', () => {
    render(<Card item={mockItem} />);

    const productTitle = screen.getByText('Test Item 1');
    expect(productTitle).toBeInTheDocument();

    const productDescription = screen.getByText(
      'Lorem ipsum dolor sit amet consectur'
    );
    expect(productDescription).toBeInTheDocument();

    const productImage = screen.getByAltText('Product Preview');
    expect(productImage).toBeInTheDocument();
  });

  it('Render quantity fields,increment/decrement button and add to cart button', () => {
    render(<Card item={mockItem} />);

    const quantityField = screen.getByLabelText('Qty :');
    expect(quantityField).toBeInTheDocument();

    const incrementQty = screen.getByAltText('Increment Quantity');
    expect(incrementQty).toBeInTheDocument();

    const decrementQty = screen.getByAltText('Decrement Quantity');
    expect(decrementQty).toBeInTheDocument();

    const addToCart = screen.getByAltText('Add to cart');
    expect(addToCart).toBeInTheDocument();
  });
  it('Render error message if card type is not shop or cart', () => {
    render(<Card item={mockItem} type="none" />);

    const error = screen.getByText('Unexpected Error has occured');
    expect(error).toBeInTheDocument();
  });
});

describe('Card button working correctly', () => {
  it('Increment quantity correctly', async () => {
    const user = userEvent.setup();
    render(<Card item={mockItem} />);

    const incrementQty = screen.getByAltText('Increment Quantity');
    expect(incrementQty).toBeInTheDocument();

    await user.click(incrementQty);

    const qtyValue = await screen.findByDisplayValue('2');
    expect(qtyValue.value).toEqual('2');
  });
  it('Decrement quantity correctly', async () => {
    const user = userEvent.setup();
    render(<Card item={mockItem} />);

    const incrementQty = screen.getByAltText('Increment Quantity');
    const decrementQty = screen.getByAltText('Decrement Quantity');
    expect(incrementQty).toBeInTheDocument();
    expect(decrementQty).toBeInTheDocument();

    await user.click(incrementQty);
    await user.click(incrementQty);
    await user.click(decrementQty);
    await user.click(decrementQty);

    const qtyValue = await screen.findByDisplayValue('1');
    expect(qtyValue.value).toEqual('1');
  });

  it("Shouldn't decrement quantity below 1", async () => {
    const user = userEvent.setup();
    render(<Card item={mockItem} />);

    const decrementQty = screen.getByAltText('Decrement Quantity');

    await user.click(decrementQty);
    await user.click(decrementQty);

    const qtyValue = await screen.findByDisplayValue('1');
    expect(qtyValue.value).toEqual('1');
  });

  it('Add item to cart ', async () => {
    const user = userEvent.setup();

    render(<Card item={mockItem} />);
    globalThis.localStorage.setItem('userId', 1);

    const addToCart = screen.getByAltText('Add to cart');
    await user.click(addToCart);

    const successCart = await screen.findByText('Added to cart');
    expect(successCart).toBeInTheDocument();
  });

  it('Should add item quantity for same product added to cart', async () => {
    const user = userEvent.setup();
    render(<Card item={mockItem} />);
    globalThis.localStorage.setItem('userId', 1);

    const addToCart = screen.getByAltText('Add to cart');
    await user.click(addToCart);
    await user.click(addToCart);

    const quantity = JSON.parse(localStorage.getItem('userCart')).cartItems[0]
      .quantity;
    expect(quantity).toEqual(2);
  });

  it("Shouldn't add item to cart when user not logged in", async () => {
    const user = userEvent.setup();
    render(<Card item={mockItem} />);

    const addToCart = screen.getByAltText('Add to cart');
    await user.click(addToCart);

    const failCart = await screen.findByText('Failed to add item to cart');
    expect(failCart).toBeInTheDocument();
  });
});

describe('Render different card for cart items', () => {
  it('Should render delete item instead of add to cart', () => {
    render(<Card item={mockItem} type="cart" />);

    const deleteItem = screen.getByAltText('Delete from cart');
    expect(deleteItem).toBeInTheDocument();
  });
});
