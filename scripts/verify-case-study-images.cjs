const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const fs = require('fs');

const distDir = path.join(__dirname, '..', 'dist');

function resolveBrowserExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }
  return null;
}

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  let filePath = path.join(distDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  } else if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.json': 'application/json'
  };

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
    } else {
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      res.end(data);
    }
  });
});

server.listen(4179, async () => {
  console.log('Testing server running on http://localhost:4179');
  const executablePath = resolveBrowserExecutable();
  console.log('Using browser executable:', executablePath);
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: executablePath || undefined,
    args: ['--no-sandbox']
  });
  
  try {
    // 1. Desktop Test
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto('http://localhost:4179/blog/non-surgical-pain-treatment-before-after-mri-xray', { waitUntil: 'networkidle0' });

    // Scroll to bottom and back to trigger any lazy loaders if any remain
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight / 2);
      await new Promise(r => setTimeout(r, 500));
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise(r => setTimeout(r, 500));
      window.scrollTo(0, 0);
    });

    console.log('\n--- DESKTOP VERIFICATION ---');
    const imagesInfo = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img[src*="knee-oa"], img[src*="slipped-disc"], img[src*="frozen-shoulder"]'));
      return imgs.map(img => ({
        src: img.src,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        displayedWidth: img.clientWidth,
        displayedHeight: img.clientHeight,
        loading: img.getAttribute('loading')
      }));
    });

    console.log(`Found ${imagesInfo.length} scan images:`);
    imagesInfo.forEach((info, idx) => {
      console.log(`[Image ${idx + 1}] src: ${info.src}`);
      console.log(`  complete: ${info.complete}, natural: ${info.naturalWidth}x${info.naturalHeight}, displayed: ${info.displayedWidth}x${info.displayedHeight}, loading: ${info.loading}`);
    });

    const allLoaded = imagesInfo.length >= 6 && imagesInfo.every(i => i.complete && i.naturalWidth > 0 && i.naturalHeight > 0);
    console.log(`\nAll scan images successfully loaded with real dimensions: ${allLoaded ? 'PASS' : 'FAIL'}`);

    // Check for any pricing/currency symbols (clean regex)
    const hasPricing = await page.evaluate(() => {
      const text = document.body.innerText;
      const priceMatches = text.match(/(?:₹|INR|\$\s*\d+|\bRs\.?\s*\d+)/gi);
      return priceMatches;
    });
    console.log(`Pricing check: ${hasPricing ? 'FAIL (' + hasPricing.join(', ') + ')' : 'PASS (Zero pricing/currency)'}`);

    // Check visibility and overflow
    const layoutIssues = await page.evaluate(() => {
      return {
        bodyScrollWidth: document.body.scrollWidth,
        windowInnerWidth: window.innerWidth,
        hasHorizontalOverflow: document.body.scrollWidth > window.innerWidth
      };
    });
    console.log(`Desktop Horizontal Overflow: ${layoutIssues.hasHorizontalOverflow ? 'FAIL' : 'PASS'}`);

    // 2. Mobile Test
    console.log('\n--- MOBILE VERIFICATION (375x812) ---');
    await page.setViewport({ width: 375, height: 812 });
    await page.reload({ waitUntil: 'networkidle0' });

    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight / 2);
      await new Promise(r => setTimeout(r, 500));
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise(r => setTimeout(r, 500));
      window.scrollTo(0, 0);
    });

    const mobileLayout = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img[src*="knee-oa"], img[src*="slipped-disc"], img[src*="frozen-shoulder"]'));
      return {
        bodyScrollWidth: document.body.scrollWidth,
        windowInnerWidth: window.innerWidth,
        hasHorizontalOverflow: document.body.scrollWidth > window.innerWidth,
        imgsLoaded: imgs.length >= 6 && imgs.every(img => img.complete && img.naturalWidth > 0)
      };
    });
    console.log(`Mobile Horizontal Overflow: ${mobileLayout.hasHorizontalOverflow ? 'FAIL' : 'PASS'}`);
    console.log(`Mobile Images Loaded: ${mobileLayout.imgsLoaded ? 'PASS' : 'FAIL'}`);

  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    await browser.close();
    server.close();
    process.exit(0);
  }
});
