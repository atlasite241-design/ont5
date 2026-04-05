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
client.connect().then(() => client.query('SELECT username, role, status, allowed_ip FROM utilisateurs'))
  .then(res => { 
    console.log("Users in DB:");
    console.table(res.rows);
    client.end();
  })
  .catch(err => { 
    console.error("Error:", err); 
    client.end(); 
  });
