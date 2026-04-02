import { Pool } from 'pg';

const connectionString = 
  process.env.DATABASE_URL || 'postgresql://exim_user:exim_password@localhost:5432/exim_db';

export const db = new Pool({
  connectionString,
});

export const query = (text: string, params?: any[]) => db.query(text, params);
