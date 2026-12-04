const http = require('http');

http.get('http://localhost:3000', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', async () => {
    // Find all images
    const imgMatches = [...data.matchAll(/src="([^"]+)"/g)].map(m => m[1]);
    const uniqueImages = [...new Set(imgMatches)].filter(src => !src.startsWith('data:'));
    console.log(`Found ${uniqueImages.length} images on homepage.`);

    let failed = 0;
    for (const src of uniqueImages) {
      const url = src.startsWith('http') ? src : 'http://localhost:3000' + src;
      await new Promise((resolve) => {
        http.get(url, (imgRes) => {
          if (imgRes.statusCode !== 200) {
            console.error(`IMAGE FAILED: ${src} -> Status ${imgRes.statusCode}`);
            failed++;
          }
          resolve();
        }).on('error', (err) => {
          console.error(`IMAGE ERROR: ${src} -> ${err.message}`);
          failed++;
          resolve();
        });
      });
    }
    console.log(`Image check completed. Total: ${uniqueImages.length}, Failed: ${failed}`);
  });
});
