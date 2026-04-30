import { SIGNS_SEED, assertSeedCoversAllIds } from "../data/signsSeedData.js";
import { getPool } from "../db.js";
/**
 * Sobrescribe filas con texto UTF-8 real desde Node (evita mojibake típico de scripts SQL montados en Windows).
 * Idempotente: INSERT … ON DUPLICATE KEY UPDATE.
 */
export async function syncSignsFromNode() {
    assertSeedCoversAllIds();
    const pool = getPool();
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();
        for (const s of SIGNS_SEED) {
            await conn.query(`INSERT INTO zodiac_signs (
           id, nombre, simbolo, elemento, modalidad, planeta_regente, fechas, descripcion, rasgos_json, orden
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, CAST(? AS JSON), ?)
         ON DUPLICATE KEY UPDATE
           nombre = VALUES(nombre),
           simbolo = VALUES(simbolo),
           elemento = VALUES(elemento),
           modalidad = VALUES(modalidad),
           planeta_regente = VALUES(planeta_regente),
           fechas = VALUES(fechas),
           descripcion = VALUES(descripcion),
           rasgos_json = VALUES(rasgos_json),
           orden = VALUES(orden)`, [
                s.id,
                s.nombre,
                s.simbolo,
                s.elemento,
                s.modalidad,
                s.planetaRegente,
                s.fechas,
                s.descripcion,
                JSON.stringify(s.rasgos),
                s.orden,
            ]);
        }
        await conn.commit();
        console.log("Signos sincronizados (UTF-8 desde Node).");
    }
    catch (e) {
        await conn.rollback();
        throw e;
    }
    finally {
        conn.release();
    }
}
