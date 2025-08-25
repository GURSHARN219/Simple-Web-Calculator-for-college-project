# Simple Web Calculator

A lightweight, responsive calculator built with HTML, CSS, and JavaScript.

![Calculator UI](./calculator.png)

## Features

- Basic arithmetic: add, subtract, multiply, divide, percent
- Clear (C), Delete (backspace), Toggle sign (+/-)
- Decimal input with guard against multiple decimals in a number segment
- Keyboardless click UI; mobile-friendly layout

## Project Structure

```text
web_learn/
├─ index.html      # Markup & button layout
├─ styles.css      # Styling
├─ script.js       # Calculator logic & event handling
├─ calculator.png  # Screenshot/preview of the app
└─ README.md       # This file
```

## How to Run (no build needed)

1. Open `index.html` directly in your browser.
2. Click the buttons to enter an expression.
3. Press `=` to evaluate. Use `C` to clear, `del` to backspace, and `+/-` to toggle the sign.

## Notes

- The logic avoids invalid expressions by replacing trailing operators and preventing multiple decimals in a single number.
- For learning purposes, `eval` is used to evaluate the expression. Do not use this pattern with untrusted input.

## Troubleshooting

- If clicks don’t work, ensure the script is loaded at the end of `index.html` and that buttons are inside the `.calculator` container.
- If the display shows `Error`, it means the expression was invalid (e.g., division by 0 or malformed input). Clear with `C` and try again.
