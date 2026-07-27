const http = require('http');

const request = (options, data = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
};

const runTests = async () => {
  try {
    console.log('--- Register User ---');
    const registerRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }, {
      email: 'test@example.com',
      password: 'password123',
      role: 'admin',
      restaurantName: 'Test Restaurant'
    });
    console.log(`Status: ${registerRes.status}`);
    console.log(`Response:`, registerRes.data);

    console.log('\n--- Login User ---');
    const loginRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }, {
      email: 'test@example.com',
      password: 'password123',
    });
    console.log(`Status: ${loginRes.status}`);
    console.log(`Response:`, loginRes.data);

    const token = loginRes.data.token;
    if (!token) {
      throw new Error('No token received');
    }

    console.log('\n--- Get Restaurants ---');
    const getRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/restaurants',
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    console.log(`Status: ${getRes.status}`);
    console.log(`Response:`, getRes.data);

  } catch (error) {
    console.error('Test failed:', error);
  }
};

runTests();
