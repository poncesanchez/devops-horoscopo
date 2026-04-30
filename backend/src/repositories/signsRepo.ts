import type { RowDataPacket } from "mysql2";
import { getPool } from "../db.js";
import type { SignInfo, ZodiacSignId } from "../data/signs.js";

interface SignRow extends RowDataPacket {
  id: string;
  nombre: string;
  simbolo: string;
  elemento: string;
  modalidad: string;
  planeta_regente: string;
  fechas: string;
  descripcion: string;
  rasgos_json: unknown;
}

function parseRasgos(raw: unknown): string[] {
  if (Array.isArray(raw) && raw.every((x) => typeof x === "string")) return raw;
  if (typeof raw === "string") {
    try {
      const j = JSON.parse(raw) as unknown;
      if (Array.isArray(j) && j.every((x) => typeof x === "string")) return j;
    } catch {
      /* ignore */
    }
  }
  return [];
}

function rowToSignInfo(row: SignRow): SignInfo {
  const rasgos = parseRasgos(row.rasgos_json);
  return {
    id: row.id as ZodiacSignId,
    nombre: row.nombre,
    simbolo: row.simbolo,
    elemento: row.elemento as SignInfo["elemento"],
    modalidad: row.modalidad as SignInfo["modalidad"],
    planetaRegente: row.planeta_regente,
    fechas: row.fechas,
    descripcion: row.descripcion,
    rasgos,
  };
}

export async function listSignsBrief(): Promise<
  Pick<SignInfo, "id" | "nombre" | "simbolo" | "fechas" | "elemento">[]
> {
  const pool = getPool();
  const [rows] = await pool.query<SignRow[]>(
    `SELECT id, nombre, simbolo, fechas, elemento
     FROM zodiac_signs
     ORDER BY orden ASC, id ASC`,
  );
  return rows.map((r) => ({
    id: r.id as ZodiacSignId,
    nombre: r.nombre,
    simbolo: r.simbolo,
    fechas: r.fechas,
    elemento: r.elemento as SignInfo["elemento"],
  }));
}

export async function getSignById(id: ZodiacSignId): Promise<SignInfo | null> {
  const pool = getPool();
  const [rows] = await pool.query<SignRow[]>(
    `SELECT id, nombre, simbolo, elemento, modalidad, planeta_regente, fechas, descripcion, rasgos_json
     FROM zodiac_signs
     WHERE id = ?
     LIMIT 1`,
    [id],
  );
  const row = rows[0];
  return row ? rowToSignInfo(row) : null;
}

export async function getSignsPair(
  a: ZodiacSignId,
  b: ZodiacSignId,
): Promise<{ signA: SignInfo; signB: SignInfo } | null> {
  const pool = getPool();
  const [rows] = await pool.query<SignRow[]>(
    `SELECT id, nombre, simbolo, elemento, modalidad, planeta_regente, fechas, descripcion, rasgos_json
     FROM zodiac_signs
     WHERE id IN (?, ?)`,
    [a, b],
  );
  const map = new Map(rows.map((r) => [r.id, rowToSignInfo(r)]));
  const signA = map.get(a);
  const signB = map.get(b);
  if (!signA || !signB) return null;
  return { signA, signB };
}
