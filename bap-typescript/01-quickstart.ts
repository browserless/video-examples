import Browserless from "@browserless.io/bap-ts";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

// connect() is synchronous and opens no socket. The WebSocket opens on newPage().
const browser = Browserless.connect({
  browserWSEndpoint: "wss://production-sfo.browserless.io/chromium/bql",
  token: TOKEN,
});

const page = await browser.newPage();
await page.goto("https://scraping-sandbox.netlify.app/products");

const { markdown } = await page.markdown({ selector: ".product-grid" });
console.log(markdown);

// close() closes every page and its socket, freeing your account concurrency.
await browser.close();
