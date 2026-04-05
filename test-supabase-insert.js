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

async function run() {
  await client.connect();
  console.log("Connected to Supabase.");

  // Generate 1000 dummy records
  const records = [];
  for (let i = 0; i < 1000; i++) {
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

  const values = [];
  const placeholders = records.map((record, index) => {
    const offset = index * 7;
    values.push(record.id, record.msan, record.location, record.sn, record.version, record.vendorId, record.status);
    return `($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4}, $${offset + 5}, $${offset + 6}, $${offset + 7})`;
  }).join(",");

  console.log(`Inserting ${records.length} records with ${values.length} parameters...`);

  try {
    await client.query("BEGIN");
    console.time("Insert");
    const result = await client.query(
      `INSERT INTO huawei_records (id, msan, location, sn, version, vendor_id, status) 
       VALUES ${placeholders} 
       ON CONFLICT (id) DO NOTHING`,
      values
    );
    console.timeEnd("Insert");
    await client.query("ROLLBACK"); // Don't actually keep test data
    console.log("Success! Inserted rowCount:", result.rowCount);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Local insertion error:", err);
  } finally {
    await client.end();
  }
}

run();
