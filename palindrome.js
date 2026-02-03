#!/usr/bin/env node
// Palindrome utilities and simple CLI

function normalizeString(s) {
  return s.replace(/[^a-z0-9]/gi, '').toLowerCase();
}

function isPalindromeString(s) {
  const n = normalizeString(String(s));
  return n === n.split('').reverse().join('');
}

function isPalindromeNumber(x) {
  if (typeof x === 'number') {
    if (!Number.isFinite(x)) return false;
    if (x < 0) return false;
    x = String(x);
  }
  return isPalindromeString(x);
}

// Longest palindromic substring (expand around center O(n^2))
function longestPalindromicSubstring(s) {
  if (!s) return '';
  let start = 0, end = 0;

  function expand(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left--; right++;
    }
    return [left + 1, right - 1];
  }

  for (let i = 0; i < s.length; i++) {
    let [l1, r1] = expand(i, i);
    if (r1 - l1 > end - start) { start = l1; end = r1; }

    let [l2, r2] = expand(i, i + 1);
    if (r2 - l2 > end - start) { start = l2; end = r2; }
  }
  return s.slice(start, end + 1);
}

// Simple CLI
function printHelp() {
  console.log('Usage: node palindrome.js <command> <value>');
  console.log('Commands:');
  console.log('  check-string <text>    Check if <text> is a palindrome (ignores non-alnum)');
  console.log('  check-number <num>     Check if <num> is a palindrome (negative -> false)');
  console.log('  longest <text>         Print longest palindromic substring of <text>');
}

if (require.main === module) {
  const [, , cmd, ...rest] = process.argv;
  const value = rest.join(' ');
  if (!cmd) { printHelp(); process.exit(1); }

  if (cmd === 'check-string') {
    console.log(isPalindromeString(value));
  } else if (cmd === 'check-number') {
    const n = Number(value);
    if (Number.isNaN(n)) { console.error('Invalid number'); process.exit(2); }
    console.log(isPalindromeNumber(n));
  } else if (cmd === 'longest') {
    console.log(longestPalindromicSubstring(value));
  } else {
    printHelp(); process.exit(1);
  }
}

module.exports = { isPalindromeString, isPalindromeNumber, longestPalindromicSubstring };
