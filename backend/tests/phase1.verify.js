require('dotenv').config();
const http = require('http');
const app = require('../src/app');
const { connectDB, disconnectDB } = require('../src/config/db');
const { runSeed } = require('../src/seeds/seed');

async function request(port, method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: {
          ...(data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => {
          let parsed = raw;
          try {
            parsed = JSON.parse(raw);
          } catch (_) {}
          resolve({ status: res.statusCode, data: parsed });
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function main() {
  const dbInfo = await connectDB();
  console.log('DB Mode:', dbInfo.mode);

  const seedRes = await runSeed({ closeAfter: false });
  console.log('Seed Result:', seedRes);

  const server = app.listen(0);
  const port = server.address().port;
  console.log('Test server listening on port', port);

  try {
    const health = await request(port, 'GET', '/api/health');
    if (health.status !== 200 || !health.data.success) throw new Error('Health check failed');
    console.log('PASS /api/health:', health.status);

    const unauth = await request(port, 'GET', '/api/auth/me');
    if (unauth.status !== 401) throw new Error('Expected 401 for unauthenticated /api/auth/me');
    console.log('PASS unauthenticated /api/auth/me blocked (401)');

    const demoBuyer = await request(port, 'POST', '/api/auth/login', {
      email: 'buyer@kottravai.demo',
      password: 'Demo@123',
    });
    if (demoBuyer.status !== 200 || !demoBuyer.data.token || demoBuyer.data.user.role !== 'buyer') {
      throw new Error('Demo buyer login failed: ' + JSON.stringify(demoBuyer));
    }
    console.log('PASS Demo Buyer login:', demoBuyer.data.user.email, demoBuyer.data.user.role);

    const demoSeller = await request(port, 'POST', '/api/auth/login', {
      email: 'seller@kottravai.demo',
      password: 'Demo@123',
    });
    if (demoSeller.status !== 200 || demoSeller.data.user.role !== 'seller') {
      throw new Error('Demo seller login failed');
    }
    console.log('PASS Demo Seller login:', demoSeller.data.user.email, demoSeller.data.user.role);

    const me = await request(port, 'GET', '/api/auth/me', null, demoBuyer.data.token);
    if (me.status !== 200 || me.data.user.email !== 'buyer@kottravai.demo') {
      throw new Error('/api/auth/me failed');
    }
    console.log('PASS GET /api/auth/me:', me.data.user.companyName);

    const regEmail = `testbuyer_${Date.now()}@example.com`;
    const reg = await request(port, 'POST', '/api/auth/register', {
      name: 'Test Buyer',
      email: regEmail,
      password: 'Password123',
      companyName: 'EcoTest Corp',
      role: 'buyer',
    });
    if (reg.status !== 201 || !reg.data.token) {
      throw new Error('Register failed: ' + JSON.stringify(reg));
    }
    console.log('PASS POST /api/auth/register:', reg.data.user.email);

    const svg = await request(port, 'GET', '/api/assets/product/GV-BOX-001.svg');
    if (svg.status !== 200 || !String(svg.data).includes('<svg')) {
      throw new Error('SVG asset endpoint failed');
    }
    console.log('PASS GET /api/assets/product/GV-BOX-001.svg');

    console.log('ALL PHASE 1 BACKEND TESTS PASSED!');
  } finally {
    server.close();
    await disconnectDB();
  }
}

main().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
