import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import { preview } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const PORT = 4173;

function getServiceSlugs() {
  const servicesFile = path.join(rootDir, 'src', 'data', 'servicesData.js');
  const content = fs.readFileSync(servicesFile, 'utf-8');
  
  const dedicatedSlugs = new Set(['schools', 'hospitals', 'interior-design', 'interior']);
  const slugRegex = /slug:\s*['"]([^'"]+)['"]/g;
  const slugs = [];
  let match;
  while ((match = slugRegex.exec(content)) !== null) {
    const slug = match[1];
    if (!dedicatedSlugs.has(slug)) {
      slugs.push(slug);
    }
  }
  return slugs;
}

async function prerender() {
  console.log('--- Starting Static Route Prerendering ---');

  if (!fs.existsSync(distDir)) {
    console.error('dist/ directory does not exist. Run "vite build" first.');
    process.exit(1);
  }

  const staticRoutes = [
    '/',
    '/about',
    '/services',
    '/interior',
    '/schools',
    '/hospitals',
    '/packages',
    '/gallery',
    '/contact'
  ];

  const serviceSlugs = getServiceSlugs();
  const serviceRoutes = serviceSlugs.map((slug) => `/services/${slug}`);
  const allRoutes = [...staticRoutes, ...serviceRoutes];

  // Launch Vite preview server
  const previewServer = await preview({
    root: rootDir,
    preview: { port: PORT, host: 'localhost' }
  });
  console.log(`Prerender Vite preview server running at http://localhost:${PORT}`);

  const commonChromePaths = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser'
  ];

  let executablePath = null;
  for (const p of commonChromePaths) {
    if (fs.existsSync(p)) {
      executablePath = p;
      break;
    }
  }

  let browser;
  try {
    const launchOptions = {
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    };
    if (executablePath) {
      launchOptions.executablePath = executablePath;
    }
    browser = await puppeteer.launch(launchOptions);
  } catch (e) {
    console.warn('Initial puppeteer launch failed, attempting default launch:', e.message);
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }

  const page = await browser.newPage();

  // Log page errors if any
  page.on('pageerror', (err) => {
    console.error('  [PAGE ERROR]:', err.message);
  });

  const renderedPages = [];

  for (const route of allRoutes) {
    const url = `http://localhost:${PORT}${route}`;
    console.log(`Prerendering: ${route} -> ${url}`);

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    
    // Wait for React to mount and react-helmet-async to update title & head
    await page.waitForFunction(() => {
      const h1 = document.querySelector('h1');
      const title = document.title;
      return h1 && title && title.length > 0;
    }, { timeout: 8000 }).catch(() => {});

    // Brief delay to ensure React Helmet flushes all tags to head
    await new Promise((resolve) => setTimeout(resolve, 500));

    const html = await page.content();
    renderedPages.push({ route, html });
  }

  await browser.close();
  previewServer.httpServer.close();

  // Save all pre-rendered files
  for (const { route, html } of renderedPages) {
    let targetFilePath;
    if (route === '/') {
      targetFilePath = path.join(distDir, 'index.html');
    } else {
      const routeDir = path.join(distDir, route.replace(/^\//, ''));
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      targetFilePath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(targetFilePath, html, 'utf-8');
    console.log(`✓ Saved pre-rendered HTML to ${path.relative(rootDir, targetFilePath)}`);
  }

  console.log(`--- Prerendering Complete! Pre-rendered ${allRoutes.length} routes. ---`);
}

prerender().catch((err) => {
  console.error('Prerender process error:', err);
  process.exit(1);
});
