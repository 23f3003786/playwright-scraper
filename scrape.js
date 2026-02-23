const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  let totalSum = 0;

  const seeds = ['16','17','18','19','20','21','22','23','24','25'];
  const baseUrl = 'https://sanand0.github.io/tdsdata/js_table/?seed=';

  for (const seed of seeds) {
    console.log(`🔄 Scraping seed ${seed}...`);
    await page.goto(baseUrl + seed, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    await page.waitForSelector('table', { timeout: 10000 });
    
    const numbers = await page.$$eval('td, th', els => 
      els.map(el => {
        const text = el.textContent?.trim();
        const num = parseFloat(text);
        return isNaN(num) ? 0 : num;
      }).filter(n => n > 0)
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`✅ Seed ${seed}: ${numbers.length} numbers, sum = ${pageSum.toFixed(2)}`);
    totalSum += pageSum;
  }

  console.log(`🎉 GRAND TOTAL SUM: ${Math.round(totalSum * 100) / 100}`);
  await browser.close();
})();
