import Browserless from "@browserless.io/bap-ts";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

const browser = Browserless.connect({
  browserWSEndpoint: "wss://production-sfo.browserless.io/chromium/bql",
  token: TOKEN,
});

const page = await browser.newPage();
await page.goto("https://scraping-sandbox.netlify.app/products");

const products = await page.$$eval(".product-title");
console.log(products.map((product) => product.innerText));

await browser.close();
