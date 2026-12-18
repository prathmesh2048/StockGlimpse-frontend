const http = require('http');
const fs = require('fs');
const path = require('path');

const SLUGS = [
  'tradeye-vs-excel-tradesviz-edgewonk',
  'weekly-trade-review-checklist',
  'download-groww-angel-one-tradebook',
  'why-you-sell-too-early',
];

// Hard stop: never let this script hang the build
setTimeout(() => {
  console.log('PRERENDER SKIPPED: timed out. Site deploys as normal SPA.');
  process.exit(0);
}, 4 * 60 * 1000);

(async () => {
  let browser, server;
  try {
    const puppeteer = require('puppeteer');
    const handler = require('serve-handler');

    server = http.createServer((req, res) =>
      handler(req, res, {
        public: 'build',
        rewrites: [{ source: '**', destination: '/index.html' }],
      })
    );
    await new Promise((r) => server.listen(0, r));
    const port = server.address().port;

    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });

    let ok = 0;
    for (const slug of SLUGS) {
      try {
        const page = await browser.newPage();

        // Only allow our own local files; block GA, Google OAuth, fonts, your API
        await page.setRequestInterception(true);
        page.on('request', (r) =>
          r.url().startsWith(`http://localhost:${port}`) ? r.continue() : r.abort()
        );

        await page.goto(`http://localhost:${port}/blogs/${slug}`, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });

        // Wait until the article AND the SEO tags (set in useEffect) exist
        await page.waitForFunction(
          () =>
            document.querySelector('article h1') &&
            document.querySelector('script[type="application/ld+json"]') &&
            document.querySelector('link[rel="canonical"]'),
          { timeout: 20000 }
        );

        const html = await page.content();
        await page.close();

        // Sanity checks before we overwrite anything
        if (html.length < 5000 || !html.includes('<h1') || !html.includes('application/ld+json')) {
          throw new Error('output looked incomplete');
        }

        const dir = path.join('build', 'blogs', slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
        console.log(`prerendered OK: ${slug} (${html.length} bytes)`);
        ok++;
      } catch (e) {
        console.log(`PRERENDER FAILED for ${slug}: ${e.message} (will serve as SPA)`);
      }
    }
    console.log(`Prerender finished: ${ok}/${SLUGS.length} pages`);
  } catch (e) {
    console.log(`PRERENDER SKIPPED: ${e.message}. Site deploys as normal SPA.`);
  } finally {
    try { if (browser) await browser.close(); } catch (_) {}
    try { if (server) server.close(); } catch (_) {}
    process.exit(0); // always success
  }
})();