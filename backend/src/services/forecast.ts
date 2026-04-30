import type { ZodiacSignId } from "../data/signs.js";

const AREAS = [
  "amor",
  "trabajo",
  "salud emocional",
  "finanzas",
  "creatividad",
  "familia",
  "amistades",
  "proyectos personales",
] as const;

const TONES = [
  "La energía del día favorece",
  "Mercurio sugiere pausa en",
  "Venus acentúa",
  "Marte impulsa",
  "La Luna invita a cuidar",
  "Júpiter amplía posibilidades en",
  "Saturno pide estructura en",
  "Urano sorprende en el ámbito de",
] as const;

const CLOSINGS = [
  "Confía en tu intuición al decidir.",
  "Un gesto pequeño puede abrir puertas grandes.",
  "Evita forzar resultados: el timing cósmico acompaña.",
  "Comunica con claridad y evita suposiciones.",
  "Buen día para cerrar un ciclo menor y respirar.",
  "La constancia rinde más que el impulso aislado.",
  "Abre espacio a lo nuevo sin soltar lo esencial.",
] as const;

/** Deterministic pseudo-random 0..max-1 from string seed */
function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function buildForecast(sign: ZodiacSignId, dateIso: string): {
  signo: ZodiacSignId;
  fecha: string;
  resumen: string;
  amor: string;
  trabajo: string;
  energia: number;
  suerte: number;
} {
  const seed = `${sign}-${dateIso}`;
  const h = hashSeed(seed);

  const area1 = AREAS[h % AREAS.length];
  const area2 = AREAS[(h >> 3) % AREAS.length];
  const tone = TONES[(h >> 5) % TONES.length];
  const close = CLOSINGS[(h >> 7) % CLOSINGS.length];

  const energia = 60 + (h % 35);
  const suerte = 55 + ((h >> 2) % 40);

  const resumen = `${tone} ${area1} y ${area2}. ${close}`;

  const amor =
    h % 2 === 0
      ? "Vínculos que piden honestidad suave; mejor escuchar que convencer."
      : "Momento propicio para expresar afecto sin expectativas inmediatas.";

  const trabajo =
    (h >> 1) % 2 === 0
      ? "Prioriza una tarea clave antes de dispersarte en detalles secundarios."
      : "Colaboraciones fluidas si fijas objetivos medibles a corto plazo.";

  return {
    signo: sign,
    fecha: dateIso,
    resumen,
    amor,
    trabajo,
    energia,
    suerte,
  };
}
