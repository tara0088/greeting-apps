# Greeting App

A modern greeting web application with a centered UI and three random background animations (confetti, party popper, glowing burst) that run one at a time when you click **Greet**.

## Features

- **Label:** "Enter Your Name"
- **Input:** Text field with placeholder "Type your name here"
- **Button:** "Greet"
- **Output:** Displays "Hello, &lt;name&gt;!" below the button (or "Hello, there!" if the input is empty)
- **Animations:** Each click randomly triggers one of: confetti, party popper, or glowing burst. Animations clear before the next one runs.

## Project structure

```
greeting apps/
├── index.html          # Main page
├── css/
│   └── styles.css      # Layout and styling
├── js/
│   ├── main.js         # Greet button and greeting logic
│   └── animations.js   # Confetti, party popper, glowing burst
├── tests/
│   └── greeting.spec.js  # E2E tests (Playwright)
├── package.json
├── vite.config.js
├── playwright.config.js
└── README.md
```

## Commands to run and see output

### 1. Install dependencies (first time only)

```bash
cd "C:\Users\TARABAI\OneDrive\Desktop\greeting apps"
npm install
```

### 2. Run the app in development

```bash
npm run dev
```

Then open in your browser: **http://localhost:3187**

You should see the centered card with "Enter Your Name", the text input, and the "Greet" button. Type a name, click **Greet**, and see "Hello, &lt;name&gt;!" and a random background animation.

### 3. Build for production

```bash
npm run build
```

Output is in the `dist/` folder. To preview the production build:

```bash
npm run preview
```

Then open the URL shown (e.g. http://localhost:4173).

### 4. Run tests (verification)

Install Playwright browsers once (if not already done):

```bash
npx playwright install chromium
```

Run all E2E tests:

```bash
npm run test
```

Expected output: **8 passed** (all tests green). The test run starts the dev server on port 3187, runs the tests, then exits.

To run tests with the browser window visible:

```bash
npm run test:headed
```

## Test coverage

The suite verifies:

- Label "Enter Your Name" is displayed
- Text input has placeholder "Type your name here"
- Button "Greet" is present
- Clicking Greet shows "Hello, &lt;name&gt;!" with the entered name
- Empty input shows "Hello, there!"
- Greeting updates when the name changes and Greet is clicked again
- Animation container is used and cleared between runs
- Multiple Greet clicks each trigger an animation without overlap

## Tech stack

- **Vite** – dev server and build
- **Vanilla JS** (ES modules) – app and animations
- **Playwright** – E2E tests
