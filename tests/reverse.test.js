import { reverseString } from '../src/reverse.js';

test('reverses string', () => {
  expect(reverseString('hello')).toBe('olleh');
});
