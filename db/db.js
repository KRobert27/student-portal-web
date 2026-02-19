import mysql from 'mysql2/promise.js';
import dotenv from 'dotenv';

dotenv.config();

export class Database {
  constructor() {
    this.pool = mysql.createPool({
      connectionLimit: 10,
      database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });
  }
}

const db = new Database();

export default db;
