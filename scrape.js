const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  let totalSum = 0;

  const seeds = ['16','17','18','19','20','21','22','23','24','25'];
  const baseUrl = 'https://sanand0.github.io/tdsdata/js_table/?seed=';

  for (const seed of seeds) {
    console.log(`Scraping seed ${seed}...`);
    await page.goto(baseUrl + seed, { waitUntil: 'networkidle' });

    // Wait for tables and find all number cells (td/th with numeric content)
    await page.waitForSelector('table');
    const numbers = await page.$$eval('td, th', els => 
      els.flatMap(el => {
        const text = el.textContent.trim();
        const num = parseFloat(text);
        return isNaN(num) ? [] : [num];
      })
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed} sum: ${pageSum}`);
    totalSum += pageSum;
  }

  console.log(`GRAND TOTAL SUM: ${totalSum}`);
  await browser.close();
})();
