<<<<<<< HEAD
import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

afterEach(() => {
  cleanup();
});
=======
import { expect, afterEach, vi, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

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

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
>>>>>>> 630fb4f (Initial commit)
