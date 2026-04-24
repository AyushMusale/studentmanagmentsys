import mysql from "mysql2/promise";
import { env } from "../../config/env.js";

const pool = mysql.createPool({
  host: env.dbHost,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  waitForConnections: true,
  connectionLimit: 10,
});

export const db = {
  query(sql, params) {
    return pool.query(sql, params);
  },
};

