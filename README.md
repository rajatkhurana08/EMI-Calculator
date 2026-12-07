# Loan EMI Calculator

A small loan EMI calculator built with React and Bootstrap. It has no build step: React is loaded in the browser from a CDN, so the project is plain static files.

**Live demo:** https://emi-calculator-liart-seven.vercel.app/
**GitHub repository:** https://github.com/rajatkhurana08/EMI-Calculator

![alt text](image.png)

## Features

- Inputs for loan amount, annual interest rate and tenure (years or months)
- Input validation with inline error messages
- Calculate and Reset buttons
- Monthly EMI, total interest, total payable and a principal/interest split bar
- Responsive layout and automatic dark mode

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate (annual rate ÷ 12 ÷ 100)
- `n` = number of monthly instalments

At a 0% rate the formula falls back to `P / n`.

## Validation rules

| Field         | Rule                                       |
| ------------- | ------------------------------------------ |
| Loan amount   | 1,000 to 100,000,000                       |
| Interest rate | 0 to 40 (% per year)                       |
| Tenure        | Whole number, up to 40 years or 480 months |

## Project structure

```
emi-calculator/
├── index.html                  # page, Bootstrap link, import map for React
├── package.json                # npm scripts (start, test)
├── README.md
├── .gitignore
├── src/
│   ├── main.js                 # mounts the app
│   ├── App.js
│   ├── components/
│   │   └── EmiCalculator/
│   │       ├── index.js
│   │       ├── EmiCalculator.js    # form state and layout
│   │       ├── Field.js            # labelled input with error text
│   │       ├── ResultPanel.js      # EMI and totals
│   │       └── EmiCalculator.css
│   └── lib/
│       ├── html.js             # JSX-like templates (htm)
│       ├── emi.js              # EMI formula
│       ├── validate.js         # validation rules
│       └── format.js           # INR currency formatting
└── tests/
    ├── emi.test.js
    └── validate.test.js
```

## Run locally

Browsers block ES modules on `file://`, so serve the folder:

```bash
npx serve .
# or
python -m http.server 8000
```

Then open the address it prints (for example `http://localhost:3000`). In VS Code you can also right-click `index.html` and choose **Open with Live Server**.

## Run the tests

Requires Node.js 18 or newer. No install step is needed.

```bash
npm test
```

## Deploy

The site is static, so any static host works. For GitHub Pages: push to GitHub, then go to **Settings → Pages**, set the source to **Deploy from a branch**, choose `main` and `/ (root)`, and save.

## Tech

- [React 18](https://react.dev/) and [htm](https://github.com/developit/htm), loaded from esm.sh
- [Bootstrap 5.3](https://getbootstrap.com/), loaded from jsDelivr
- Node's built-in test runner

## Author

E-Mail - rajatkhurana53@gmail.com | Connect Me on LinkedIn - https://www.linkedin.com/in/rajatkhurana08/ 

## License

MIT
