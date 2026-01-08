# CodeAlpha Task 1 — Age Calculator

A simple, accessible, and responsive Age Calculator built with HTML, CSS, and JavaScript. Enter your Date of Birth and get your exact age in years, months, and days.

## Features
- Input fields for Day, Month, Year (keyboard-friendly)
- Accurate age breakdown (years, months, days) with month/day borrowing
- Validation with clear messages
  - Month 1–12, Day range based on month and leap years
  - Year ≥ 1900 and not in the future
  - Invalid dates (e.g., 31/04/2000) detected
- Responsive UI and accessible semantics (`aria-live`, proper labels)

## Tech Stack
- HTML: Form and structure
- CSS: Styling and responsive layout
- JavaScript: Date logic, DOM manipulation, validation

## Project Structure
```
AgeCalculator/
├─ index.html
├─ styles.css
└─ script.js
```

## Getting Started
1) Open the project locally
- Double-click `index.html` (or open it in your browser).

2) Use the calculator
- Enter Day, Month, Year and click "Calculate Age".
- Results appear below with years, months, and days.

## Validation Rules
- Month: 1–12
- Day: 1–`daysInMonth(year, month)` (handles leap years)
- Year: ≥ 1900 and ≤ current year
- Date must not be in the future
- Invalid dates trigger an error message and no calculation is shown

## Test Cases
- Same day as today → `0 years, 0 months, 0 days`
- Leap year: `29/02/2000` → valid
- Invalid date: `31/04/2000` → error
- Future date → error

## How It Works (Brief)
- On submit, inputs are parsed and validated.
- `daysInMonth(year, month)` determines the valid day range.
- Age is computed by subtracting and borrowing when day/month underflows.
- The result is rendered into the DOM via `textContent`.


