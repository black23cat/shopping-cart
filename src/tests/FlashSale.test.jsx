import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import FlashSale from '../components/FlashSale/FlashSale';

const mockItems = [
  {
    id: 1,
    title: 'Test Item 1',
    price: 99,
    description: 'Lorem ipsum dolor sit amet consectur',
    category: 'test',
    image: 'example.com',
    rating: {
      rate: 3.9,
      count: 120,
    },
  },
  {
    id: 2,
    title: 'Test Item 2',
    price: 99.99,
    description: 'Lorem ipsum dolor sit amet consectur',
    category: 'test',
    image: 'example.com',
    rating: {
      rate: 4.5,
      count: 120,
    },
  },
  {
    id: 3,
    title: 'Test Item 3',
    price: 109.95,
    description: 'Lorem ipsum dolor sit amet consectur',
    category: 'test',
    image: 'example.com',
    rating: {
      rate: 4.8,
      count: 120,
    },
  },
  {
    id: 4,
    title: 'Test Item 4',
    price: 109.95,
    description: 'Lorem ipsum dolor sit amet consectur',
    category: 'test',
    image: 'example.com',
    rating: {
      rate: 4.8,
      count: 120,
    },
  },
];

beforeEach(() => {
  globalThis.fetch = vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockItems[0]),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockItems[1]),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockItems[2]),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockItems[3]),
    });
});

vi.mock('../components/Card/Card.jsx', () => {
  return {
    default: ({ item }) => (
      <div className="card" data-testid="card">
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
    ),
  };
});

describe('Fetch items data ', () => {
  it('Render loading component on fetch request', async () => {
    render(<FlashSale />);

    await waitFor(() => {
      const loadingSpinner = screen.getByTestId('spinner');
      expect(loadingSpinner).toBeInTheDocument();
    });
  });

  it('Call fetch 4 times', async () => {
    render(<FlashSale />);

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(4);
    });
  });

  it('Show error on failed API request', async () => {
    globalThis.fetch = vi.fn(() => {
      return Promise.reject({
        ok: false,
        json: () => Promise.reject('Server Error'),
      });
    });

    render(<FlashSale />);

    await waitFor(() => {
      const error = screen.getByTestId('error');
      expect(error).toBeInTheDocument();
    });
  });
});
