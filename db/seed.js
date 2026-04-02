const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  connectionString: 'postgresql://exim_user:exim_password@localhost:5432/exim_db',
});

async function main() {
  const client = await pool.connect();
  try {
    console.log('Running schema...');
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(schema);
    console.log('Schema created.');

    const adminHash = await bcrypt.hash('admin123', 10);
    const customerHash = await bcrypt.hash('customer123', 10);

    console.log('Inserting default users...');
    await client.query(`
      INSERT INTO users (email, password_hash, role, company_name)
      VALUES 
        ('admin@etj.com', $1, 'ADMIN', 'ETJ International'),
        ('customer@etj.com', $2, 'CUSTOMER', 'Demo Client Corp')
      ON CONFLICT (email) DO NOTHING;
    `, [adminHash, customerHash]);

    console.log('Seeding complete.');
  } catch (err) {
    console.error('Error during seeding:', err);
  } finally {
    client.release();
    pool.end();
  }
}

main();
