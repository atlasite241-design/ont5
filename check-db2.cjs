require('dotenv/config');
const { Client } = require('pg');
const client = new Client({ connectionString: process.env.DATABASE_URL });
client.connect().then(() => client.query('SELECT * FROM utilisateurs LIMIT 1'))
  .then(res => { 
    console.log(Object.keys(res.rows[0] || {})); 
    return client.query('ALTER TABLE utilisateurs ADD COLUMN IF NOT EXISTS allowed_ip TEXT');
  })
  .then(() => {
    console.log('ALTER TABLE done');
    client.end();
  })
  .catch(err => { 
    console.error(err); 
    client.end(); 
  });
