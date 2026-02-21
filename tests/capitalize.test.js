import { capitalize } from '../src/capitalize.js';

test('capitalizes first letter', () => {
  expect(capitalize('hello')).toBe('Hello');
});
