import test from 'node:test';
import assert from 'node:assert/strict';
import { isRateLimited } from '../lib/rateLimit.js';

test('contact rate limit allows five enquiries per address, then blocks', () => {
  const now = 1_000_000;
  for (let i = 0; i < 5; i += 1) assert.equal(isRateLimited('203.0.113.9', now + i), false);
  assert.equal(isRateLimited('203.0.113.9', now + 6), true);
  assert.equal(isRateLimited('198.51.100.4', now + 6), false, 'other visitors are unaffected');
  assert.equal(isRateLimited('203.0.113.9', now + 11 * 60 * 1000), false, 'the window resets');
});

test('requests without a client address are never blocked', () => {
  for (let i = 0; i < 10; i += 1) assert.equal(isRateLimited(''), false);
});
