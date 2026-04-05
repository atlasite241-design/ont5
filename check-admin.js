import fs from 'fs';
import pg from 'pg';
const { Client } = pg;

const envFile = fs.readFileSync('.env', 'utf8');
const dbUrlMatch = envFile.match(/DATABASE_URL=["']?([^"'\n]+)["']?/);
if (!dbUrlMatch) {
  process.exit(1);
}
const dbUrl = dbUrlMatch[1];

const client = new Client({ connectionString: dbUrl });
client.connect().then(() => client.query("SELECT username, password FROM utilisateurs WHERE username = 'admin'"))
  .then(res => { 
    console.log("Admin details:");
    console.table(res.rows);
    client.end();
  })
  .catch(err => { 
    client.end(); 
  });
