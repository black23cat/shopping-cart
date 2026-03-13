import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../components/Card/Card';
import userEvent from '@testing-library/user-event';

// Setup props
const mockItem = {
  id: 0,
  title: '2in1 Shampoo',
  price: 20000,
  description: 'Lorem ipsum dolor sit amet',
  category: 'Shampoo',
  image: 'example.com/image',
};

beforeEach(() => {
  globalThis.fetch = vi.fn(() => {
    return Promise.resolve({
      json: () => Promise.resolve(mockItem),
    });
  });
});

describe('Render card component', () => {
  it('Render product name, image and description.', () => {
    render(<Card item={mockItem} />);

    const productTitle = screen.getByText('2in1 Shampoo');
    expect(productTitle).toBeInTheDocument();

    const productDescription = screen.getByText('Lorem ipsum dolor sit amet');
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

    const addToCart = screen.getByAltText('Add to cart');

    await user.click(addToCart);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
