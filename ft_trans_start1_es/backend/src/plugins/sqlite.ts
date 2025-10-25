import fp from 'fastify-plugin';
import Database from 'better-sqlite3';
import path from 'path';

export const dbPlugin = fp(async (app) => {
  const dbPath = process.env.DB_PATH || path.join(process.cwd(), 'data', 'app.db');
  const db = new Database(dbPath);
  // Minimal init - create users table if not exists
  db.prepare(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password_hash TEXT,
    twofa_secret TEXT
  )`).run();
  app.decorate('db', db);
});
