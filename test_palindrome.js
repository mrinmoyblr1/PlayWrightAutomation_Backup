const assert = require('assert');
const { isPalindromeString, isPalindromeNumber, longestPalindromicSubstring } = require('./palindrome');

// String checks
assert.strictEqual(isPalindromeString('A man, a plan, a canal: Panama'), true);
assert.strictEqual(isPalindromeString('racecar'), true);
assert.strictEqual(isPalindromeString('hello'), false);

// Number checks
assert.strictEqual(isPalindromeNumber(121), true);
assert.strictEqual(isPalindromeNumber(12321), true);
assert.strictEqual(isPalindromeNumber(-121), false);

// Longest palindromic substring
assert.strictEqual(longestPalindromicSubstring('babad') === 'bab' || longestPalindromicSubstring('babad') === 'aba', true);
assert.strictEqual(longestPalindromicSubstring('cbbd'), 'bb');

console.log('All tests passed');

