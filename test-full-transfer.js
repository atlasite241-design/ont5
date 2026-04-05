// Simulating the user's App.tsx transfer behavior exactly
import fs from 'fs';
import http from 'http';

async function run() {
  const records = [];
  for (let i = 0; i < 24149; i++) {
    records.push({
      id: `test_id_huawei_${i}`,
      msan: 'TEST',
      location: 'LOC',
      sn: `TESTSN${i}`,
      version: 'V1',
      vendorId: 'HW',
      status: 'active'
    });
  }

  const payload = JSON.stringify({ records });
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/huawei-data',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (c) => data += c);
    res.on('end', () => {
      console.log('Status:', res.statusCode);
      console.log('Body:', data);
      
      // Let's also check error.log
      if (fs.existsSync('error.log')) {
        console.log('\n--- error.log content ---');
        console.log(fs.readFileSync('error.log', 'utf8'));
      }
    });
  });
  
  req.on('error', (e) => {
    console.error("HTTP Request Error:", e.message);
  });
  
  req.write(payload);
  req.end();
}

run();
