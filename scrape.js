name: TDS Table Scraper
on: [push, workflow_dispatch]

jobs:
  scrape:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js (23f3003786@ds.study.iitm.ac.in)
      uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: 'npm'
    
    - name: Install npm dependencies
      run: npm ci
    
    - name: Install Playwright browsers + Ubuntu deps ⚠️ CRITICAL STEP
      run: npx playwright install --with-deps
    
    - name: Scrape all tables and compute GRAND TOTAL
      run: node scrape.js
