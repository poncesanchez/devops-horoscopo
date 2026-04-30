function elementAffinity(ea, eb) {
    if (ea === eb)
        return 12;
    if ((ea === "Fuego" && eb === "Aire") ||
        (ea === "Aire" && eb === "Fuego") ||
        (ea === "Tierra" && eb === "Agua") ||
        (ea === "Agua" && eb === "Tierra"))
        return 8;
    if ((ea === "Fuego" && eb === "Agua") ||
        (ea === "Agua" && eb === "Fuego") ||
        (ea === "Tierra" && eb === "Aire") ||
        (ea === "Aire" && eb === "Tierra"))
        return -5;
    return 3;
}
/** Fixed base matrix (0-100) inspired by classical pairings; adjusted by element */
const BASE = {
    aries: {
        aries: 72,
        tauro: 58,
        geminis: 78,
        cancer: 62,
        leo: 88,
        virgo: 55,
        libra: 70,
        escorpio: 75,
        sagitario: 85,
        capricornio: 52,
        acuario: 80,
        piscis: 60,
    },
    tauro: {
        aries: 58,
        tauro: 74,
        geminis: 55,
        cancer: 82,
        leo: 68,
        virgo: 88,
        libra: 76,
        escorpio: 90,
        sagitario: 50,
        capricornio: 85,
        acuario: 48,
        piscis: 84,
    },
    geminis: {
        aries: 78,
        tauro: 55,
        geminis: 70,
        cancer: 58,
        leo: 82,
        virgo: 72,
        libra: 90,
        escorpio: 62,
        sagitario: 76,
        capricornio: 54,
        acuario: 92,
        piscis: 65,
    },
    cancer: {
        aries: 62,
        tauro: 82,
        geminis: 58,
        cancer: 75,
        leo: 70,
        virgo: 78,
        libra: 60,
        escorpio: 92,
        sagitario: 55,
        capricornio: 80,
        acuario: 52,
        piscis: 88,
    },
    leo: {
        aries: 88,
        tauro: 68,
        geminis: 82,
        cancer: 70,
        leo: 73,
        virgo: 58,
        libra: 85,
        escorpio: 68,
        sagitario: 90,
        capricornio: 62,
        acuario: 78,
        piscis: 72,
    },
    virgo: {
        aries: 55,
        tauro: 88,
        geminis: 72,
        cancer: 78,
        leo: 58,
        virgo: 71,
        libra: 65,
        escorpio: 84,
        sagitario: 56,
        capricornio: 90,
        acuario: 60,
        piscis: 76,
    },
    libra: {
        aries: 70,
        tauro: 76,
        geminis: 90,
        cancer: 60,
        leo: 85,
        virgo: 65,
        libra: 74,
        escorpio: 72,
        sagitario: 78,
        capricornio: 68,
        acuario: 86,
        piscis: 70,
    },
    escorpio: {
        aries: 75,
        tauro: 90,
        geminis: 62,
        cancer: 92,
        leo: 68,
        virgo: 84,
        libra: 72,
        escorpio: 76,
        sagitario: 65,
        capricornio: 88,
        acuario: 58,
        piscis: 91,
    },
    sagitario: {
        aries: 85,
        tauro: 50,
        geminis: 76,
        cancer: 55,
        leo: 90,
        virgo: 56,
        libra: 78,
        escorpio: 65,
        sagitario: 72,
        capricornio: 58,
        acuario: 88,
        piscis: 68,
    },
    capricornio: {
        aries: 52,
        tauro: 85,
        geminis: 54,
        cancer: 80,
        leo: 62,
        virgo: 90,
        libra: 68,
        escorpio: 88,
        sagitario: 58,
        capricornio: 77,
        acuario: 62,
        piscis: 74,
    },
    acuario: {
        aries: 80,
        tauro: 48,
        geminis: 92,
        cancer: 52,
        leo: 78,
        virgo: 60,
        libra: 86,
        escorpio: 58,
        sagitario: 88,
        capricornio: 62,
        acuario: 73,
        piscis: 70,
    },
    piscis: {
        aries: 60,
        tauro: 84,
        geminis: 65,
        cancer: 88,
        leo: 72,
        virgo: 76,
        libra: 70,
        escorpio: 91,
        sagitario: 68,
        capricornio: 74,
        acuario: 70,
        piscis: 78,
    },
};
function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
}
function interpretacion(porcentaje, na, nb) {
    if (porcentaje >= 85)
        return `${na} y ${nb} comparten una química natural: refuerzo mutuo y comprensión profunda.`;
    if (porcentaje >= 72)
        return `Buena base entre ${na} y ${nb}: complementan estilos con diálogo y paciencia.`;
    if (porcentaje >= 58)
        return `${na} y ${nb} pueden construir si acuerdan ritmos y expectativas con claridad.`;
    return `Desafío creativo: ${na} y ${nb} necesitan espacio y reglas comunes para no chocar.`;
}
export function computeCompatibility(a, b, signA, signB) {
    const base = BASE[a][b] ?? 65;
    const adj = elementAffinity(signA.elemento, signB.elemento);
    const porcentaje = clamp(Math.round(base + adj), 38, 96);
    const notas = [];
    notas.push(`Elementos: ${signA.elemento} (${signA.nombre}) y ${signB.elemento} (${signB.nombre}).`);
    if (a === b)
        notas.push("Mismo signo: espejo intenso; conviene diversificar perspectivas.");
    return {
        signoA: a,
        signoB: b,
        porcentaje,
        descripcion: interpretacion(porcentaje, signA.nombre, signB.nombre),
        notas,
    };
}
