This is a DSA Mini-Project intended for Submission


# DSA Infix to Postfix & Prefix Converter

This project provides an interactive tool for converting infix expressions to postfix and prefix notations. It features both:

- A **C backend** implementation for command-line usage.
- A **JavaScript frontend** implementation for instant browser-based conversion with a clean and responsive UI.

---

## Project Structure

DSA_Infix_Converter/
├── include/
│ └── converter.h # Header declarations for C backend
├── src/
│ ├── converter.c # C function implementations
│ └── main.c # CLI main program in C
└── ui/
├── index.html # Frontend HTML with input form
├── style.css # Modern styled UI with watermark
└── app.js # JS implementations of conversion

text

---

## Features

- **C backend** uses a stack-based algorithm for infix to postfix conversion and prefix conversion, handling operator precedence and parentheses correctly.
- **JavaScript frontend** performs conversions instantly in the browser with the same reliable algorithm and interactive interface.
- Responsive design works well on mobile and desktop.
- Watermark text `"Made by- Aviyansh M."` displayed at bottom of the UI.

---

## How to Run

### Run C Backend

1. Compile the backend:
gcc src/*.c -I include -o infix_converter

text
2. Run the program
./infix_converter

text
3. Input an infix expression to get postfix and prefix output in terminal.

---

### Run Frontend UI

1. Open `ui/index.html` in any modern web browser.
2. Enter infix expressions (e.g., `(A+B)*C`) and click "Convert" to see immediate prefix and postfix results.
3. The UI automatically strips spaces and validates input.

---