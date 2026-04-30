export type ZodiacSignId =
  | "aries"
  | "tauro"
  | "geminis"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "escorpio"
  | "sagitario"
  | "capricornio"
  | "acuario"
  | "piscis";

export interface SignInfo {
  id: ZodiacSignId;
  nombre: string;
  simbolo: string;
  elemento: "Fuego" | "Tierra" | "Aire" | "Agua";
  modalidad: "Cardinal" | "Fijo" | "Mutable";
  planetaRegente: string;
  fechas: string;
  rasgos: string[];
  descripcion: string;
}

export const SIGN_IDS: ZodiacSignId[] = [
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

export function normalizeSign(raw: string): ZodiacSignId | null {
  const k = raw.toLowerCase().trim();
  const map: Record<string, ZodiacSignId> = {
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
  return map[k] ?? (SIGN_IDS.includes(k as ZodiacSignId) ? (k as ZodiacSignId) : null);
}
