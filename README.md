# Playwright Native Server Setup

I created this project to learn **Playwright**. It is a very simple setup that runs a local webpage (`index.html`) so to practice writing automated tests against it.

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```
2. **Install browsers** (only needed once):

   ```bash
   npx playwright install
   ```

## How to Run

### Start the Website

Run this command to start the local web server. It serves the `index.html` file.

```bash
npm run dev
```

Your site will be running at: `http://localhost:3000/`

## Running Tests

To run the tests, use one of the following commands:

```sh
npm test
npm run test:ui
npm run test:headed
```
