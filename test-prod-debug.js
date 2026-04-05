const testProd = async () => {
  const baseUrl = 'https://ontfinderpro-mt.vercel.app';
  
  console.log('--- Testing /api/debug-env-info ---');
  try {
    const res = await fetch(`${baseUrl}/api/debug-env-info`);
    const text = await res.text();
    console.log(text);
  } catch (err) {
    console.error('Env fetch error:', err);
  }

  console.log('\n--- Testing /api/auth/login ---');
  try {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin' })
    });
    const text = await res.text();
    console.log(text);
  } catch (err) {
    console.error('Login fetch error:', err);
  }
};

testProd();
