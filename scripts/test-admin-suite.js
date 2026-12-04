const http = require('http');

function request(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: body ? (tryParse(body) || body) : null
        });
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

function tryParse(str) {
  try { return JSON.parse(str); } catch { return null; }
}

async function runTests() {
  console.log('--- STARTING STERLING EXIM ADMIN & CATALOG TEST SUITE ---');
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

  try {
    // 1. Test Admin Web Pages
    const pages = [
      '/admin/login',
      '/admin/dashboard',
      '/admin/products',
      '/admin/products/add',
      '/admin/enquiries',
      '/',
      '/products',
      '/products/400-gsm-everyday-luxury-bath-towel',
      '/contact'
    ];

    for (const p of pages) {
      const res = await request({ hostname: '127.0.0.1', port: 3000, path: p, method: 'GET' });
      assert(`GET ${p} -> 200`, res.statusCode === 200, `(Status: ${res.statusCode})`);
    }

    // 2. Test Admin Auth API: Failed login
    const failLogin = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: '/api/admin/auth',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'wrong@domain.com', password: 'BadPassword' });

    assert('POST /api/admin/auth (Invalid Credentials) -> 401', failLogin.statusCode === 401);

    // 3. Test Admin Auth API: Valid login
    const successLogin = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: '/api/admin/auth',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'sterlingexim01@gmail.com', password: 'Sterling@Exim2026!' });

    assert('POST /api/admin/auth (Valid Credentials) -> 200', successLogin.statusCode === 200 && successLogin.body?.success === true);

    // 4. Test Products List API
    const prodList = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: '/api/admin/products',
      method: 'GET'
    });

    assert('GET /api/admin/products -> 200', prodList.statusCode === 200 && Array.isArray(prodList.body?.products));
    console.log(`     -> Found ${prodList.body?.products?.length || 0} initial products in database.`);

    // 5. Test Create Product API
    const newProductPayload = {
      name: '600 GSM Royal Turkish Bath Sheet',
      category: 'Luxury Collection',
      gsm: 600,
      subtitle: 'Extra Heavyweight Combed Cotton',
      shortDescription: 'Plush 600 GSM bath sheet for high-end spa and luxury suites.',
      fullDescription: 'Crafted with zero-twist combed yarns for incredible depth and loft.',
      mainImage: '/images/products/500gsm-folded-stacks.webp',
      material: '100% Combed Turkish Cotton',
      status: 'published'
    };

    const createRes = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: '/api/admin/products',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, newProductPayload);

    assert('POST /api/admin/products (Create Product) -> 200', createRes.statusCode === 200 && createRes.body?.product?.id);
    const createdId = createRes.body?.product?.id;
    console.log(`     -> Created new product with ID: ${createdId}`);

    // 6. Test Single Product Fetch
    const singleRes = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: `/api/admin/products/${createdId}`,
      method: 'GET'
    });
    assert(`GET /api/admin/products/${createdId} -> 200`, singleRes.statusCode === 200 && singleRes.body?.product?.name === newProductPayload.name);

    // 7. Test Status Update (Hide Product)
    const patchRes = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: `/api/admin/products/${createdId}`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' }
    }, { status: 'hidden' });

    assert(`PATCH /api/admin/products/${createdId} (Hide Product) -> 200`, patchRes.statusCode === 200 && patchRes.body?.product?.status === 'hidden');

    // 8. Test Delete Product
    const deleteRes = await request({
      hostname: '127.0.0.1',
      port: 3000,
      path: `/api/admin/products/${createdId}`,
      method: 'DELETE'
    });

    assert(`DELETE /api/admin/products/${createdId} -> 200`, deleteRes.statusCode === 200 && deleteRes.body?.success === true);

    console.log('\n--- TEST SUITE SUMMARY ---');
    console.log(`Total Passed: ${passCount}`);
    console.log(`Total Failed: ${failCount}`);

    if (failCount === 0) {
      console.log('All tests passed successfully!');
      process.exit(0);
    } else {
      process.exit(1);
    }
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

runTests();
