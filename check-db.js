import fs from 'fs';
import pg from 'pg';
const { Client } = pg;

const envFile = fs.readFileSync('.env', 'utf8');
const dbUrlMatch = envFile.match(/DATABASE_URL=["']?([^"'\n]+)["']?/);
if (!dbUrlMatch) {
  console.error("No DATABASE_URL found");
  process.exit(1);
}
const dbUrl = dbUrlMatch[1];

const client = new Client({ connectionString: dbUrl });
client.connect().then(() => client.query('SELECT * FROM utilisateurs LIMIT 1'))
  .then(res => { 
    console.log("Columns:", Object.keys(res.rows[0] || {})); 
    return client.query('ALTER TABLE utilisateurs ADD COLUMN IF NOT EXISTS allowed_ip TEXT');
  })
  .then(() => {
    console.log('ALTER TABLE allowed_ip executed successfully.');
    client.end();
  })
  .catch(err => { 
    console.error("Error:", err); 
    client.end(); 
  });
