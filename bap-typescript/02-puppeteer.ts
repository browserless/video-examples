import puppeteer from "puppeteer-core";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

const browser = await puppeteer.connect({
  browserWSEndpoint: `wss://production-sfo.browserless.io/chromium?token=${TOKEN}`,
});

const page = await browser.newPage();
await page.goto("https://scraping-sandbox.netlify.app/products");

const products = await page.$$eval(".product-title", (elements) => elements.map((element) => (element as HTMLElement).innerText));
console.log(products);

await browser.close();
