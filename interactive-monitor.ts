import { chromium, Request } from 'playwright';
import fs from 'fs';
import dotenv from 'dotenv';
import { createObjectCsvWriter } from 'csv-writer';

dotenv.config();

const EMAIL = process.env.EMAIL || '';
const PASSWORD = process.env.PASSWORD || '';
const INTERACTION_DURATION_MS = 60 * 1000;
const SCREENSHOT_DIR = 'screenshots';
const CSV_FILE = 'network_errors.csv';

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR);
}

const hasCsvFile = fs.existsSync(CSV_FILE);
const getCsvWriter = () =>
  createObjectCsvWriter({
    path: CSV_FILE,
    header: [
      { id: 'timestamp', title: 'Timestamp' },
      { id: 'site', title: 'Site' },
      { id: 'requestUrl', title: 'Request URL' },
      { id: 'method', title: 'Method' },
      { id: 'error', title: 'Error Message' },
      { id: 'statusCode', title: 'Status Code' },
      { id: 'screenshot', title: 'Screenshot' }
    ],
    append: hasCsvFile
  });

function loadUrls(): string[] {
  try {
    const urlsData = fs.readFileSync('urls.json', 'utf8');
    return JSON.parse(urlsData);
  } catch (error) {
    console.error('❌ Error loading URLs from urls.json:', (error as Error).message);
    console.log('📝 Using fallback URLs...');
    return [
      'https://www.google.com/',
      'https://www.facebook.com/',
      'https://www.twitter.com/',
    ];
  }
}

async function injectCountdown(page: any, remainingSeconds: number) {
  try {
    await page.evaluate((seconds: number) => {
      if (!document.body) return;

      const existing = document.getElementById('countdown-timer-overlay');
      if (existing) return;

      const style = document.createElement('style');
      style.textContent = `
        #countdown-timer-overlay {
          position: fixed;
          top: 10px;
          right: 10px;
          padding: 8px 14px;
          z-index: 99999;
          background: rgba(0, 128, 0, 0.6); /* Green */
          color: #fff;
          font-size: 16px;
          font-family: monospace;
          border-radius: 8px;
          pointer-events: none;
          user-select: none;
          white-space: nowrap;
          width: 120px;
          text-align: right;
          transition: background 0.5s ease-in-out;
        }

        #countdown-timer-overlay.orange {
          background: rgba(255, 165, 0, 0.6); /* Orange */
        }

        #countdown-timer-overlay.red {
          background: rgba(255, 0, 0, 0.6); /* Red */
        }
      `;
      document.head.appendChild(style);

      const div = document.createElement('div');
      div.id = 'countdown-timer-overlay';
      div.textContent = `⏳ ${seconds}s left`;
      document.body.appendChild(div);

      let remaining = seconds;
      const interval = setInterval(() => {
        remaining--;
        const el = document.getElementById('countdown-timer-overlay');
        if (el) {
          el.textContent = `⏳ ${remaining}s left`;

          el.classList.remove('orange', 'red');
          if (remaining <= 5) el.classList.add('red');
          else if (remaining <= 10) el.classList.add('orange');
        }
        if (remaining <= 0) clearInterval(interval);
      }, 1000);
    }, remainingSeconds);
  } catch (error) {
    console.warn('⚠️ Failed to inject countdown timer:', (error as Error).message);
  }
}

async function monitorSingleSite(siteUrl: string, page: any) {
  const currentSiteErrors: any[] = [];

  page.removeAllListeners();

  page.on('requestfailed', (request: Request) => {
    currentSiteErrors.push({
      timestamp: new Date().toISOString(),
      site: siteUrl,
      requestUrl: request.url(),
      method: request.method(),
      error: request.failure()?.errorText || 'Request failed',
      statusCode: '',
      screenshot: ''
    });
    console.error(`❌ Request failed: [${request.method()}] ${request.url()}`);
  });

  page.on('response', (response: any) => {
    if (!response.ok()) {
      const request = response.request();
      currentSiteErrors.push({
        timestamp: new Date().toISOString(),
        site: siteUrl,
        requestUrl: response.url(),
        method: request.method(),
        error: 'Bad HTTP Response',
        statusCode: response.status(),
        screenshot: ''
      });
      console.warn(`⚠️ ${response.status()} [${request.method()}] ${response.url()}`);
    }
  });

  let startTime: number;
  let interactionStarted = false;

  page.on('framenavigated', async () => {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (interactionStarted) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const remaining = Math.max(0, Math.floor(INTERACTION_DURATION_MS / 1000) - elapsed);
      if (remaining > 0) {
        await injectCountdown(page, remaining);
      }
    }
  });

  try {
    console.log(`\n🌐 Visiting: ${siteUrl}`);
    await page.goto(siteUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });

    let loginAttempted = false;
    let loginRetries = 0;
    const MAX_RETRIES = 2;

    const autoLoginCheck = async () => {
      if (loginAttempted || loginRetries >= MAX_RETRIES) return;

      try {
        const emailSelector = await page.$('input[type="email"], input[name*="email" i], input[name*="username" i]');
        const passwordSelector = await page.$('input[type="password"]');

        if (emailSelector && passwordSelector && EMAIL && PASSWORD) {
          console.log('🔐 Login form detected. Auto-filling credentials...');
          await emailSelector.fill(EMAIL);
          await passwordSelector.fill(PASSWORD);

          const submitButton = await page.$('button[type="submit"], input[type="submit"], button:has-text("Login")');
          if (submitButton) {
            await submitButton.click();
            console.log('🚀 Submitted login form');
          } else {
            console.warn('⚠️ Submit button not found.');
          }

          loginAttempted = true;
        }
      } catch (error) {
        loginRetries++;
        console.error(`❌ Login attempt ${loginRetries} failed: ${(error as Error).message}`);
        if (loginRetries >= MAX_RETRIES) {
          console.warn('🚫 Skipping further login attempts for this site.');
          loginAttempted = true;
        }
      }
    };

    console.log(`🕹️ You have ${INTERACTION_DURATION_MS / 1000}s to interact...`);
    
    startTime = Date.now();
    interactionStarted = true;
    await injectCountdown(page, Math.floor(INTERACTION_DURATION_MS / 1000));
    
    const loginInterval = setInterval(autoLoginCheck, 3000);
    await new Promise(resolve => setTimeout(resolve, INTERACTION_DURATION_MS));
    clearInterval(loginInterval);
    interactionStarted = false;

    const safeName = siteUrl.replace(/https?:\/\//, '').replace(/[^\w]/g, '_');
    const fileName = `${SCREENSHOT_DIR}/${safeName}_${Date.now()}.png`;
    await page.screenshot({ path: fileName, fullPage: true });
    console.log(`📸 Screenshot saved: ${fileName}`);

    currentSiteErrors.forEach(e => (e.screenshot = fileName));
    const writer = getCsvWriter();
    await writer.writeRecords(currentSiteErrors);

    if (currentSiteErrors.length > 0) {
      console.log(`📝 Logged ${currentSiteErrors.length} error(s) to CSV`);
    } else {
      console.log(`✅ No network issues detected.`);
    }

  } catch (err) {
    console.error(`🚨 Error visiting ${siteUrl}: ${(err as Error).message}`);
  }
}

async function runInteractiveSession() {
  const browser = await chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });

  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();

  const urls = loadUrls();
  for (const url of urls) {
    await monitorSingleSite(url, page);
  }

  await browser.close();
  console.log(`🎉 Done! All logs written to ${CSV_FILE}`);
}

runInteractiveSession().catch(console.error);
