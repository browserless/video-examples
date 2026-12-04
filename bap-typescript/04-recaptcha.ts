import Browserless from "@browserless.io/bap-ts";

const TOKEN = process.env.BROWSERLESS_TOKEN ?? "YOUR_API_TOKEN_HERE";

const browser = Browserless.connect({
  browserWSEndpoint: "wss://production-sfo.browserless.io/chromium/bql",
  token: TOKEN,
});

const page = await browser.newPage();
await page.goto("https://www.google.com/recaptcha/api2/demo");

const result = await page.solve({ timeout: 60000 });
console.log("found:", result.found, "solved:", result.solved, "ms:", result.time);

await page.click("#recaptcha-demo-submit");
await page.waitForSelector(".recaptcha-success");
console.log((await page.text({ selector: ".recaptcha-success" })).text);

await browser.close();
