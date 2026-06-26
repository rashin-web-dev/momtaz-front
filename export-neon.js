import 'dotenv/config';
import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: 'require',
});

const TABLES = [
  'main_branch',
  'main_branch_branch_phone',
  'main_phonenumber',

  'teacher_teacher',
  'teacher_teacher_language',
  'teacher_teacherstudentcumment',

  'course_language',
  'course_book',
  'course_course',
  'course_course_book',

  'education_term',
  'education_cost',

  'calender_date',

  'gallery_video',
  'gallery_mediatype',
  'gallery_pictures',

  'student_student',
  'score_scores',

  'accounts_customuser',
];

async function main() {
  console.log('Starting full Neon → JSON export...\n');

  const client = await pool.connect();
  try {
    const dataDir = path.join(process.cwd(), 'content');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

    let failed = 0;
    for (const table of TABLES) {
      console.log(`Exporting ${table}...`);
      try {
        const result = await client.query(`SELECT * FROM "${table}"`);
        fs.writeFileSync(
          path.join(dataDir, `${table}.json`),
          JSON.stringify(result.rows, null, 2),
          'utf8'
        );
        console.log(`✓ ${table}: ${result.rowCount} rows`);
      } catch (err) {
        failed++;
        console.error(`✗ ${table}: ${err.message}`);
      }
    }

    if (failed > 0) {
      console.log(`\n⚠ Export completed with ${failed} failed table(s).`);
    } else {
      console.log('\n✅ Export completed successfully.');
    }
  } finally {
    client.release();
    await pool.end();
  }
}

main();
