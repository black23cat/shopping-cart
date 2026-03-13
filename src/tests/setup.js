<<<<<<< HEAD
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
=======
import { expect, afterEach, vi } from 'vitest';
>>>>>>> 2273d05 (test: Add cleanup function to clean all mocks)
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
>>>>>>> 630fb4f (Initial commit)
