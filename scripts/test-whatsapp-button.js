const http = require('http');

function get(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:3000${path}`, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    }).on('error', reject);
  });
}

async function run() {
  console.log('--- TESTING FLOATING WHATSAPP CHAT BUTTON ---');
  let passCount = 0;
  let failCount = 0;

  const assert = (name, cond, details = '') => {
    if (cond) {
      console.log(`[PASS] ${name}`);
      passCount++;
    } else {
      console.error(`[FAIL] ${name} ${details}`);
      failCount++;
    }
  };

  const expectedNumber = '918999393831';
  const expectedMsgEncoded = encodeURIComponent('Hello STERLING EXIM, I visited your website and would like to know more about your towel products and business enquiries.');
  const fullExpectedHref = `https://wa.me/${expectedNumber}?text=${expectedMsgEncoded}`;

  const publicPages = [
    '/',
    '/products',
    '/products/400-gsm-everyday-luxury-bath-towel',
    '/about',
    '/contact',
    '/quality'
  ];

  for (const p of publicPages) {
    const res = await get(p);
    assert(`Page ${p} status 200`, res.statusCode === 200);

    const hasWhatsAppNumber = res.body.includes(`wa.me/${expectedNumber}`);
    assert(`Page ${p} contains correct WhatsApp number (${expectedNumber})`, hasWhatsAppNumber);

    const hasPrefilledMsg = res.body.includes(expectedMsgEncoded);
    assert(`Page ${p} contains URL-encoded prefilled message`, hasPrefilledMsg);

    const hasAriaLabel = res.body.includes('aria-label="Chat with STERLING EXIM on WhatsApp"');
    assert(`Page ${p} contains accessible aria-label`, hasAriaLabel);

    const hasTooltip = res.body.includes('Chat with us on WhatsApp');
    assert(`Page ${p} contains hover tooltip text`, hasTooltip);
  }

  // Verify it is hidden on admin pages
  const adminRes = await get('/admin/login');
  const adminHasButton = adminRes.body.includes('Chat with us on WhatsApp');
  assert('Admin login page does NOT display floating customer chat button', !adminHasButton);

  console.log('\n--- WHATSAPP BUTTON TEST SUMMARY ---');
  console.log(`Total Passed: ${passCount}`);
  console.log(`Total Failed: ${failCount}`);

  if (failCount === 0) {
    console.log('All WhatsApp button tests passed successfully!');
    process.exit(0);
  } else {
    process.exit(1);
  }
}

run();
