import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: 'require',
});

async function main() {
  const client = await pool.connect();
  try {
    const tablesRes = await client.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    console.log('=== TABLES ===');
    tablesRes.rows.forEach(r => console.log(r.table_name));

    for (const t of tablesRes.rows) {
      const colsRes = await client.query(`
        SELECT column_name, data_type FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = $1
        ORDER BY ordinal_position;
      `, [t.table_name]);
      console.log(`\n--- ${t.table_name} ---`);
      colsRes.rows.forEach(c => {
        console.log(`  ${c.column_name} (${c.data_type})`);
      });
    }
  } finally {
    client.release();
    await pool.end();
  }
}

main();
