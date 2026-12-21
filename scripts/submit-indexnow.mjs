import fs from 'fs';
import https from 'https';
import path from 'path';

// Submits exactly the URLs in the built sitemap. Run after `npm run build` and deploy.
async function submitToIndexNow() {
  const sitemapPath = path.join(process.cwd(), 'out', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('out/sitemap.xml not found. Run `npm run build` first.');
    process.exit(1);
  }
  const urls = [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) {
    console.error('No <loc> entries in out/sitemap.xml.');
    process.exit(1);
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow for immediate search engine indexing...`);

  const payload = JSON.stringify({
    host: 'deedpolluk.uk',
    key: 'fb2ffe0022a7482d935b5872964b5dd5',
    keyLocation: 'https://deedpolluk.uk/fb2ffe0022a7482d935b5872964b5dd5.txt',
    urlList: urls
  });

  const options = {
    hostname: 'api.indexnow.org',
    port: 443,
    path: '/IndexNow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  const req = https.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode} ${res.statusCode === 202 ? '(Accepted by IndexNow / Bing / Yandex)' : ''}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
      console.log(`BODY: ${chunk}`);
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.write(payload);
  req.end();
}

submitToIndexNow();
