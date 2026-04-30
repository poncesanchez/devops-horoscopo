import mysql from "mysql2/promise";

export type DbConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
};

export function readDbConfig(): DbConfig {
  return {
    host: process.env.MYSQL_HOST ?? "127.0.0.1",
    port: Number(process.env.MYSQL_PORT) || 3306,
    user: process.env.MYSQL_USER ?? "astro",
    password: process.env.MYSQL_PASSWORD ?? "astro_secret",
    database: process.env.MYSQL_DATABASE ?? "astro",
  };
}

let pool: mysql.Pool | null = null;

export function getPool(): mysql.Pool {
  if (!pool) {
    const c = readDbConfig();
    pool = mysql.createPool({
      host: c.host,
      port: c.port,
      user: c.user,
      password: c.password,
      database: c.database,
      waitForConnections: true,
      connectionLimit: 10,
      enableKeepAlive: true,
      charset: "utf8mb4",
    });
    pool.on("connection", (conn) => {
      void conn.query("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci");
    });
  }
  return pool;
}

export async function pingDb(): Promise<boolean> {
  try {
    const p = getPool();
    const conn = await p.getConnection();
    await conn.ping();
    conn.release();
    return true;
  } catch {
    return false;
  }
}

export async function waitForDb(maxAttempts = 40, delayMs = 1500): Promise<void> {
  let lastErr: unknown;
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const p = getPool();
      const conn = await p.getConnection();
      await conn.query("SELECT 1");
      conn.release();
      console.log("MySQL conectado");
      return;
    } catch (e) {
      lastErr = e;
      console.warn(`Esperando MySQL (intento ${i + 1}/${maxAttempts})…`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error(`No se pudo conectar a MySQL: ${String(lastErr)}`);
}
