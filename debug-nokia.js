import fs from 'fs';
import pg from 'pg';
const { Client } = pg;

const envFile = fs.readFileSync('.env', 'utf8');
const dbUrlMatch = envFile.match(/DATABASE_URL=["']?([^"'\n]+)["']?/);
if (!dbUrlMatch) { console.error("No DATABASE_URL found"); process.exit(1); }
const dbUrl = dbUrlMatch[1];

const client = new Client({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });
client.connect()
  .then(() => client.query(
    "SELECT msan, location, sn, vendor_id FROM ont_records WHERE vendor_id ILIKE '%ALCL%' OR sn ILIKE 'ALCL%' OR version ILIKE 'ALCL%' LIMIT 5"
  ))
  .then(res => { 
    console.log("Nokia records raw data:");
    console.log(JSON.stringify(res.rows, null, 2));
    client.end();
  })
  .catch(err => { console.error("Error:", err.message); client.end(); });
