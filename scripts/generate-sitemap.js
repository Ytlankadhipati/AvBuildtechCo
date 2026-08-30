import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const DOMAIN = 'https://avbuildtech.in';
const currentDate = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { url: '/', changefreq: 'weekly', priority: '1.0' },
  { url: '/about', changefreq: 'monthly', priority: '0.8' },
  { url: '/services', changefreq: 'weekly', priority: '0.9' },
  { url: '/interior', changefreq: 'weekly', priority: '0.9' },
  { url: '/schools', changefreq: 'monthly', priority: '0.8' },
  { url: '/hospitals', changefreq: 'monthly', priority: '0.8' },
  { url: '/packages', changefreq: 'weekly', priority: '0.9' },
  { url: '/gallery', changefreq: 'weekly', priority: '0.8' },
  { url: '/contact', changefreq: 'monthly', priority: '0.8' }
];

// Extract dynamic services routes safely by parsing src/data/servicesData.js
function getServiceSlugs() {
  const servicesFile = path.join(rootDir, 'src', 'data', 'servicesData.js');
  const content = fs.readFileSync(servicesFile, 'utf-8');
  
  // Dedicated routes mapped to top-level pages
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

const serviceSlugs = getServiceSlugs();
const serviceRoutes = serviceSlugs.map((slug) => ({
  url: `/services/${slug}`,
  changefreq: 'weekly',
  priority: '0.85'
}));

const allRoutes = [...staticRoutes, ...serviceRoutes];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${DOMAIN}${route.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

// Write to public/sitemap.xml
const publicDir = path.join(rootDir, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml.trim() + '\n', 'utf-8');
console.log(`✓ Generated public/sitemap.xml with ${allRoutes.length} URLs.`);

// Write to dist/sitemap.xml if dist exists
const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml.trim() + '\n', 'utf-8');
  console.log(`✓ Generated dist/sitemap.xml with ${allRoutes.length} URLs.`);
}
