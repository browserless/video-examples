// Plain Puppeteer over CDP on a real site, with an ordinary Chrome and no
// anti-bot help. Yelp serves a device check instead of results, so
// waitForSelector times out after 30 seconds. That is the expected result.
import puppeteer from "puppeteer-core";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

const browser = await puppeteer.connect({
  browserWSEndpoint: `wss://production-sfo.browserless.io/chromium?token=${TOKEN}`,
});

const page = await browser.newPage();
await page.goto("https://www.yelp.com/search?find_desc=coffee&find_loc=San+Francisco,+CA",
  { waitUntil: "domcontentloaded" });

await page.waitForSelector("h3 a[href*='/biz/']", { timeout: 30000 });
const listings = await page.$$eval("h3 a[href*='/biz/']", (els) => els.map((el) => el.innerText));
console.log(listings.slice(0, 5));

await browser.close();
