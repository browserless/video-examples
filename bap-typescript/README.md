# Browserless · BAP with TypeScript

The scripts from the BAP TypeScript setup video. **BAP** (Browser Automation Protocol) is
Browserless's own automation protocol. The `@browserless.io/bap-ts` SDK gives you a
Puppeteer-shaped API (`newPage`, `goto`, `$$eval`, `click`) plus methods Puppeteer doesn't have,
like `page.markdown()` and `page.solve()`. It speaks BrowserQL over one WebSocket, so it only
connects to `/bql` endpoints, and those are stealth routes.

| File | What it shows |
|------|---------------|
| `01-quickstart.ts` | Connect, open a page, and get the product grid back as markdown |
| `02-puppeteer.ts` | Read eight product titles with Puppeteer over CDP |
| `03-bap.ts` | The same eight titles with BAP |
| `04-recaptcha.ts` | Find and solve the reCAPTCHA on Google's demo form, then submit it |
| `05-yelp-puppeteer.ts` | Plain Puppeteer on a Yelp search. It gets a device check and times out |
| `06-yelp-bap.ts` | The same Yelp search with BAP, which returns the listings |

## Setup

Requires Node.js 22.12+ and a Browserless API token from your
[account dashboard](https://browserless.io/account/).

```bash
git clone https://github.com/browserless/video-examples.git
cd video-examples/bap-typescript
npm install
cp .env.example .env
```

Paste your token into `.env` as `BROWSERLESS_TOKEN`. Keep the file out of git; it's already in
`.gitignore`. Each script falls back to a `YOUR_API_TOKEN_HERE` placeholder, so you can also
paste the token straight into the file as shown in the video.

### Starting from an empty folder instead

This is the setup from the video. `@browserless.io/bap-ts` is an ES module, so either mark the
package as one:

```bash
npm install @browserless.io/bap-ts
npm install --save-dev tsx
npm pkg set type=module
npx tsx 01-quickstart.ts
```

or leave `package.json` alone and give the file an `.mts` extension:

```bash
npx tsx 01-quickstart.mts
```

## Run it

```bash
npm run quickstart       # 01: the product grid as markdown
npm run puppeteer        # 02: product titles over CDP
npm run bap              # 03: the same titles over BAP
npm run recaptcha        # 04: found: true solved: true ms: ..., then "Verification Success... Hooray!"
npm run yelp:puppeteer   # 05: times out after 30 s; that is the point
npm run yelp:bap         # 06: the first five coffee shops
```

## What to look for in the code

- **`connect()` is synchronous and opens no socket.** `Browserless.connect()` returns
  straight away. The WebSocket opens on `browser.newPage()`, so that's the line where a bad
  token or endpoint shows up.
- **Always call `browser.close()`.** It closes every page and its socket. A script that
  exits without it keeps the session open and counts against your account's concurrency
  until it times out.
- **Use a `/bql` endpoint.** BAP won't connect to CDP endpoints like `/chromium`. Use
  `wss://production-sfo.browserless.io/chromium/bql`, or the `/bql` route in your region.
- **No callbacks.** Compare `02-puppeteer.ts` with `03-bap.ts`. Puppeteer's `$$eval` runs your
  callback inside the browser. BAP's `$$eval` returns the elements with their `innerText`, and you
  map over them in Node.
- **`solve()` returns what happened.** `04-recaptcha.ts` prints `found`, `solved` and the
  time it took. Go by those values, not by the checkbox: it can still look unticked after
  `solve()` has returned `solved: true`. The success message after the submit click is what
  confirms it.

## Docs

- [`@browserless.io/bap-ts` on npm](https://www.npmjs.com/package/@browserless.io/bap-ts)
- [Browserless documentation](https://docs.browserless.io/)
