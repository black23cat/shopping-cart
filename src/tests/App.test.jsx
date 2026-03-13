import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  render,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import App from '../components/App/App';
import { MemoryRouter } from 'react-router';

beforeEach(() => {
  globalThis.fetch = vi.fn(() => {
    const mockUser = {
      id: 1,
      username: 'stranger_visitor',
      email: 'stranger@email.com',
      password: 'stranger_here',
    };
    return Promise.resolve({
      json: () => Promise.resolve(mockUser),
    });
  });
});

// Mock FlashSale components rendered on App components
vi.mock('../components/FlashSale/FlashSale.jsx', () => {
  const mockItems = [
    {
      id: 0,
      title: 'Mock item 1',
    },
    {
      id: 1,
      title: 'Mock item 2',
    },
    {
      id: 2,
      title: 'Mock item 3',
    },
  ];
  return {
    default: () => (
      <div data-testid="flashSale">
        {mockItems.map((item) => {
          return <div key={item.id}>{item.title}</div>;
        })}
      </div>
    ),
  };
});

describe('Render Homepage', () => {
  it('Render flash sale section', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() => {
      const flashSale = screen.getByTestId('flashSale');
      expect(flashSale).toBeInTheDocument();
    });
  });

  it('Render redirect button and text to shop page', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() => {
      const text = screen.getByText('Browse more items', { exact: false });
      expect(text).toBeInTheDocument();
      const redirectButton = screen.getByText('Go To Shop Page', {
        exact: false,
      });
      expect(redirectButton).toBeInTheDocument();
    });
  });
});

describe('Fetch user data', () => {
  it('Display loading message when fetching user data', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    const loading = screen.getByText('Fetching User data...');
    expect(loading).toBeInTheDocument();
    await waitForElementToBeRemoved(() =>
      screen.getByText('Fetching User data...'),
    );
  });

  it('Fetch user data on first render', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(1);
    });
  });

  it('Display error message when user not found', async () => {
    globalThis.fetch = vi.fn().mockRejectedValueOnce(() => {
      return Promise.reject({
        json: () => Promise.reject('Server error'),
      });
    });
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    const loginError = await screen.findByText('Failed to get user data');
    expect(loginError).toBeInTheDocument();
  });
});
