import cors from "cors";
import express from "express";
import { normalizeSign } from "./data/signs.js";
import { pingDb, waitForDb } from "./db.js";
import { getSignById, getSignsPair, listSignsBrief } from "./repositories/signsRepo.js";
import { syncSignsFromNode } from "./repositories/syncSignsFromNode.js";
import { buildForecast } from "./services/forecast.js";
import { computeCompatibility } from "./services/compatibility.js";
const PORT = Number(process.env.PORT) || 5000;
async function main() {
    await waitForDb();
    await syncSignsFromNode();
    const app = express();
    app.use(cors({ origin: true }));
    app.use(express.json({ limit: "1mb" }));
    app.use((_req, res, next) => {
        const sendJson = res.json.bind(res);
        res.json = (body) => {
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            return sendJson(body);
        };
        next();
    });
    app.get("/health", async (_req, res) => {
        const baseDatos = await pingDb();
        res.json({ ok: true, servicio: "astro-api", base_datos: baseDatos });
    });
    app.get("/api/signs", async (_req, res) => {
        try {
            const signos = await listSignsBrief();
            res.json({ signos });
        }
        catch (e) {
            console.error(e);
            res.status(500).json({ error: "No se pudieron obtener los signos" });
        }
    });
    app.get("/api/signs/:sign", async (req, res) => {
        const id = normalizeSign(req.params.sign);
        if (!id) {
            res.status(404).json({ error: "Signo no reconocido" });
            return;
        }
        try {
            const signo = await getSignById(id);
            if (!signo) {
                res.status(404).json({ error: "Signo no encontrado en la base de datos" });
                return;
            }
            res.json({ signo });
        }
        catch (e) {
            console.error(e);
            res.status(500).json({ error: "Error al consultar el signo" });
        }
    });
    app.get("/api/forecast/:sign", async (req, res) => {
        const id = normalizeSign(req.params.sign);
        if (!id) {
            res.status(404).json({ error: "Signo no reconocido" });
            return;
        }
        try {
            const exists = await getSignById(id);
            if (!exists) {
                res.status(404).json({ error: "Signo no encontrado" });
                return;
            }
        }
        catch (e) {
            console.error(e);
            res.status(500).json({ error: "Error al validar el signo" });
            return;
        }
        const fecha = typeof req.query.fecha === "string" && req.query.fecha
            ? req.query.fecha
            : new Date().toISOString().slice(0, 10);
        res.json({ pronostico: buildForecast(id, fecha) });
    });
    app.get("/api/compatibility/:a/:b", async (req, res) => {
        const a = normalizeSign(req.params.a);
        const b = normalizeSign(req.params.b);
        if (!a || !b) {
            res.status(404).json({ error: "Uno o ambos signos no son válidos" });
            return;
        }
        try {
            const pair = await getSignsPair(a, b);
            if (!pair) {
                res.status(404).json({ error: "No se encontraron ambos signos en la base de datos" });
                return;
            }
            res.json({
                compatibilidad: computeCompatibility(a, b, pair.signA, pair.signB),
            });
        }
        catch (e) {
            console.error(e);
            res.status(500).json({ error: "Error al calcular compatibilidad" });
        }
    });
    app.post("/api/compatibility", async (req, res) => {
        const signoA = typeof req.body?.signoA === "string" ? normalizeSign(req.body.signoA) : null;
        const signoB = typeof req.body?.signoB === "string" ? normalizeSign(req.body.signoB) : null;
        if (!signoA || !signoB) {
            res.status(400).json({ error: "Envía signoA y signoB (ids en español o inglés)" });
            return;
        }
        try {
            const pair = await getSignsPair(signoA, signoB);
            if (!pair) {
                res.status(404).json({ error: "No se encontraron ambos signos en la base de datos" });
                return;
            }
            res.json({
                compatibilidad: computeCompatibility(signoA, signoB, pair.signA, pair.signB),
            });
        }
        catch (e) {
            console.error(e);
            res.status(500).json({ error: "Error al calcular compatibilidad" });
        }
    });
    app.use((_req, res) => {
        res.status(404).json({ error: "Ruta no encontrada" });
    });
    app.listen(PORT, () => {
        console.log(`Astro API en http://localhost:${PORT}`);
    });
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
