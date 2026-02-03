# Palindrome utilities

This small Node.js script provides three utilities:

- `check-string`: check if text is a palindrome (ignores non-alphanumeric and case)
- `check-number`: check if a number is a palindrome (negative numbers are not palindromes)
- `longest`: print the longest palindromic substring

Files:

- `palindrome.js` — main script and exported functions
- `test_palindrome.js` — simple tests

Quick usage:

```bash
# Check a string
node palindrome.js check-string "A man, a plan, a canal: Panama"

# Check a number
node palindrome.js check-number 12321

# Find longest palindromic substring
node palindrome.js longest "babad"

# Run tests
node test_palindrome.js
```
