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

  const records = [];
  for (let i = 0; i < 5000; i++) {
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

  const ids = records.map(r => r.id);
  const msans = records.map(r => r.msan);
  const locations = records.map(r => r.location);
  const sns = records.map(r => r.sn);
  const versions = records.map(r => r.version);
  const vendorIds = records.map(r => r.vendorId);
  const statuses = records.map(r => r.status);

  console.log(`Inserting ${records.length} records using UNNEST...`);

  try {
    console.time("InsertUNNEST");
    const result = await client.query(
      `INSERT INTO huawei_records (id, msan, location, sn, version, vendor_id, status) 
       SELECT * FROM UNNEST($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::text[], $7::text[])
       ON CONFLICT (id) DO NOTHING`,
      [ids, msans, locations, sns, versions, vendorIds, statuses]
    );
    console.timeEnd("InsertUNNEST");
    console.log("Success! Inserted rowCount:", result.rowCount);
  } catch (err) {
    console.error("Local insertion error:", err);
  } finally {
    await client.query("DELETE FROM huawei_records WHERE id LIKE 'test_id_huawei_%'");
    await client.end();
  }
}

run();
