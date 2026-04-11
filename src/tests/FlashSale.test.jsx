import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import FlashSale from '../components/FlashSale/FlashSale';
import mockItems from '../data/data';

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
      const loadingSpinner = screen.getAllByTestId('spinner');
      expect(loadingSpinner[0]).toBeInTheDocument();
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
