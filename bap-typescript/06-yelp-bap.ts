// The same Yelp search over BAP, which only connects to the stealth /bql routes.
import Browserless from "@browserless.io/bap-ts";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

const browser = Browserless.connect({
  browserWSEndpoint: "wss://production-sfo.browserless.io/chromium/bql",
  token: TOKEN,
});

const page = await browser.newPage();
await page.goto("https://www.yelp.com/search?find_desc=coffee&find_loc=San+Francisco,+CA",
  { waitUntil: "domContentLoaded" });

await page.waitForSelector("h3 a[href*='/biz/']");
const listings = await page.$$eval("h3 a[href*='/biz/']");
console.log(listings.slice(0, 5).map((listing) => listing.innerText));

await browser.close();
