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
client.connect().then(() => client.query("SELECT username, length(username) as u_len, password, length(password) as p_len FROM utilisateurs WHERE username LIKE '%admin%'"))
  .then(res => { 
    console.table(res.rows);
    client.end();
  })
  .catch(err => { 
    client.end(); 
  });
