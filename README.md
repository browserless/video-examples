# Video Examples

Source code to accompany our [YouTube video series](https://www.youtube.com/@browserless). Find the script mentioned in a video description, clone this repo, and run it on your own machine.

Part of **[Browserless](https://www.browserless.io/?utm_source=github&utm_medium=referral&utm_campaign=video-examples&utm_content=top-banner)**: real browsers for AI agents and automation, in our cloud or yours.

[Get a free API key](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=video-examples&utm_content=cta-api-key) · [YouTube channel](https://www.youtube.com/@browserless) · [How to use](#how-to-use)

## How to Use

1. Clone the repo: `git clone https://github.com/browserless/video-examples.git`
2. Navigate to the relevant script folder (linked in each video description)
3. Follow the `README.md` inside that folder

## Videos & Scripts

| Video | Folder | Endpoints |
|-------|--------|-----------|
| Apartment Hunter — Browser Agents Searching Rental Sites at Once | [`apartment-hunter-agents/`](./apartment-hunter-agents) | `/agent/run` |
| E2E Testing with Browser Agents | [`e2e-testing-agents/`](./e2e-testing-agents) | Browserless MCP |
| Observability Pricing — 10 Browser Agents in Parallel | [`observability-pricing-agents/`](./observability-pricing-agents) | `/agent/run` |
| Handling 2FA with Browserless LiveURL | [`hybrid-2fa/`](./hybrid-2fa) | LiveURL |
| Persisting State — Session Management | [`persisting-state/`](./persisting-state) | Sessions |
| Standard Sessions — Session Management | [`standard-sessions/`](./standard-sessions) | Sessions |
| Web Scraping with Browserless | [`webscraping/`](./webscraping) | `/content`, `/scrape`, `/smart-scrape`, `/unblock` |
| Solving CAPTCHAs with Puppeteer & Playwright | [`SolveCaptchaPuppeteerPlaywright/`](./SolveCaptchaPuppeteerPlaywright) | `/unblock` (solveCaptchas) |
| Crawl, Search & Map with Browserless | [`crawl-search-map/`](./crawl-search-map) | `/crawl`, `/search`, `/map` |
| Amazon Bot Detection & Scraping at Scale | [`amazon-scraper/`](./amazon-scraper) | `/stealth` |
| News Scraper — daily briefing with Claude Scheduler | [`news-scraper/`](./news-scraper) | `/chromium/stealth` |
| OS Emulation — one param for a full device identity | [`os-emulation/`](./os-emulation) | `/chromium/bql`, `/chromium/stealth` |
| Give the OpenAI and Claude Agent SDKs a Real Browser | [`agent-sdks-real-browser/`](./agent-sdks-real-browser) | Browserless MCP |
| BAP with TypeScript — setup, Puppeteer comparison, CAPTCHA solving | [`bap-typescript/`](./bap-typescript) | `/chromium/bql` |
| Lighthouse Performance API at scale | [`Lighthouse-Performance-API/`](./Lighthouse-Performance-API) | `/performance` |
| Authenticated Profiles | [`auth-profiles/`](./auth-profiles) | Profiles API |
| browser-use: Automated CAPTCHA Handling | [`browseruse-captchas/`](./browseruse-captchas) | `/chromium` (CDP) |
| Claude Browser Agent from your terminal | [`claude-browser-agent/`](./claude-browser-agent) | Browserless MCP |
| Google Flights with the browser agent | [`google-flights-agent/`](./google-flights-agent) | Browserless MCP |
| Google Maps Scraper | [`google-maps-scraper/`](./google-maps-scraper) | `/chromium/bql` |

## Prerequisites

- [Node.js](https://nodejs.org/) 26.x for development; examples also run on 22.x and 24.x.
- [Python 3](https://www.python.org/) 3.8+ (for scripts that use Python)
- A Browserless API token: [sign up for free](https://www.browserless.io/signup/email?plan=free&utm_source=github&utm_medium=referral&utm_campaign=video-examples&utm_content=prerequisites)

<details>
<summary><b>Node version details</b></summary>

`.nvmrc` selects the floating major; run `nvm install && nvm use` from the
repository root before entering an example folder.
Node 22.x and 24.x remain compatibility targets for customers running these
examples in their own environments. Individual examples retain their existing
minimum versions rather than imposing a breaking runtime change.
Official Linux Node 26 binaries require `libatomic` (Debian/Ubuntu: `libatomic1`).

</details>

For the macOS news scraper, select the new Node version before rerunning
`news-scraper/setup-launchd.sh`: its LaunchAgent records the absolute Node path.

## More from Browserless

- [`browserless`](https://github.com/browserless/browserless): headless browsers for Puppeteer and Playwright, in Docker or our cloud.
- [`browserless-mcp`](https://github.com/browserless/browserless-mcp): give any AI agent a real browser through the Model Context Protocol.
- [`browserless-cli`](https://github.com/browserless/browserless-cli): turn logins from your local browser into reusable cloud profiles, from your terminal.
- [`bap-py`](https://github.com/browserless/bap-py): Python client for the Browser Automation Protocol (BAP).
- Other plugins: [Claude Code](https://github.com/browserless/claude-plugin), [Cursor](https://github.com/browserless/cursor-mcp-plugin), [Gemini CLI](https://github.com/browserless/gemini-extension), [n8n](https://github.com/browserless/n8n-nodes-browserless-api), [Dify](https://github.com/browserless/dify-plugin).
- Framework examples: [LangChain](https://github.com/browserless/browserless-langchain), [LlamaIndex](https://github.com/browserless/browserless-llamaindex), [Agno](https://github.com/browserless/browserless-agno), [Mastra](https://github.com/browserless/mastra-cookbook).
- [All repositories](https://github.com/browserless)

[YouTube](https://www.youtube.com/@browserless) · [Blog](https://www.browserless.io/blog?utm_source=github&utm_medium=referral&utm_campaign=video-examples&utm_content=footer) · [Changelog](https://www.browserless.io/changelog?utm_source=github&utm_medium=referral&utm_campaign=video-examples&utm_content=footer) · [Status](https://status.browserless.io/) · [X](https://x.com/browserless) · [LinkedIn](https://www.linkedin.com/company/browserless)
