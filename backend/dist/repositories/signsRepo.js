import { getPool } from "../db.js";
function parseRasgos(raw) {
    if (Array.isArray(raw) && raw.every((x) => typeof x === "string"))
        return raw;
    if (typeof raw === "string") {
        try {
            const j = JSON.parse(raw);
            if (Array.isArray(j) && j.every((x) => typeof x === "string"))
                return j;
        }
        catch {
            /* ignore */
        }
    }
    return [];
}
function rowToSignInfo(row) {
    const rasgos = parseRasgos(row.rasgos_json);
    return {
        id: row.id,
        nombre: row.nombre,
        simbolo: row.simbolo,
        elemento: row.elemento,
        modalidad: row.modalidad,
        planetaRegente: row.planeta_regente,
        fechas: row.fechas,
        descripcion: row.descripcion,
        rasgos,
    };
}
export async function listSignsBrief() {
    const pool = getPool();
    const [rows] = await pool.query(`SELECT id, nombre, simbolo, fechas, elemento
     FROM zodiac_signs
     ORDER BY orden ASC, id ASC`);
    return rows.map((r) => ({
        id: r.id,
        nombre: r.nombre,
        simbolo: r.simbolo,
        fechas: r.fechas,
        elemento: r.elemento,
    }));
}
export async function getSignById(id) {
    const pool = getPool();
    const [rows] = await pool.query(`SELECT id, nombre, simbolo, elemento, modalidad, planeta_regente, fechas, descripcion, rasgos_json
     FROM zodiac_signs
     WHERE id = ?
     LIMIT 1`, [id]);
    const row = rows[0];
    return row ? rowToSignInfo(row) : null;
}
export async function getSignsPair(a, b) {
    const pool = getPool();
    const [rows] = await pool.query(`SELECT id, nombre, simbolo, elemento, modalidad, planeta_regente, fechas, descripcion, rasgos_json
     FROM zodiac_signs
     WHERE id IN (?, ?)`, [a, b]);
    const map = new Map(rows.map((r) => [r.id, rowToSignInfo(r)]));
    const signA = map.get(a);
    const signB = map.get(b);
    if (!signA || !signB)
        return null;
    return { signA, signB };
}
