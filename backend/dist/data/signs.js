export const SIGN_IDS = [
    "aries",
    "tauro",
    "geminis",
    "cancer",
    "leo",
    "virgo",
    "libra",
    "escorpio",
    "sagitario",
    "capricornio",
    "acuario",
    "piscis",
];
export function normalizeSign(raw) {
    const k = raw.toLowerCase().trim();
    const map = {
        aries: "aries",
        tauro: "tauro",
        taurus: "tauro",
        geminis: "geminis",
        géminis: "geminis",
        gemini: "geminis",
        cancer: "cancer",
        cáncer: "cancer",
        leo: "leo",
        virgo: "virgo",
        libra: "libra",
        escorpio: "escorpio",
        scorpio: "escorpio",
        sagitario: "sagitario",
        sagittarius: "sagitario",
        capricornio: "capricornio",
        capricorn: "capricornio",
        acuario: "acuario",
        aquarius: "acuario",
        piscis: "piscis",
        pisces: "piscis",
    };
    return map[k] ?? (SIGN_IDS.includes(k) ? k : null);
}
