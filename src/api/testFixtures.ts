import { randomUUID } from 'node:crypto';

// Throwaway API key value for unit tests, generated per process so that no
// credential-shaped literal is committed to the repository.
export const TEST_API_KEY = `test-${randomUUID()}`;
