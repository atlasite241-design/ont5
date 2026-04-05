const http = require('http');

async function testLocal() {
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
  console.log("Payload size:", (payload.length / 1024 / 1024).toFixed(2), "MB");

  const req = http.request('http://localhost:3000/api/huawei-data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log("Status:", res.statusCode);
      console.log("Response:", data);
    });
  });

  req.on('error', (err) => console.error('Req error:', err));
  req.write(payload);
  req.end();
}

testLocal();
