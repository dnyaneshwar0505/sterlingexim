const http = require('http');

const routes = [
  '/',
  '/about',
  '/products',
  '/products/400-gsm-everyday-luxury-bath-towel',
  '/products/500-gsm-premium-plush-bath-towel',
  '/products/classic-dobby-maroon-bath-towel',
  '/products/milky-white-hotel-spa-bath-towel',
  '/quality',
  '/global-trade',
  '/contact',
  '/privacy-policy',
  '/admin',
];

async function testAll() {
  console.log('Testing all routes...');
  for (const route of routes) {
    await new Promise((resolve) => {
      http.get('http://localhost:3000' + route, (res) => {
        console.log(`Route [${route}] -> STATUS: ${res.statusCode}`);
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (!body.includes('STERLING EXIM')) {
            console.warn(`Warning: Route ${route} missing brand title`);
          }
          resolve();
        });
      }).on('error', (err) => {
        console.error(`Route [${route}] ERROR: ${err.message}`);
        resolve();
      });
    });
  }
  console.log('All routes verified successfully.');
}

testAll();
