import type { SignInfo, ZodiacSignId } from "./signs.js";

export type SignSeedRecord = SignInfo & { orden: number };

/** Fuente canónica UTF-8: evita depender del encoding de scripts .sql en Docker/Windows. */
export const SIGNS_SEED: SignSeedRecord[] = [
  {
    id: "aries",
    nombre: "Aries",
    simbolo: "♈",
    elemento: "Fuego",
    modalidad: "Cardinal",
    planetaRegente: "Marte",
    fechas: "21 mar – 19 abr",
    descripcion:
      "Primera energía del zodíaco: iniciativa, coraje y honestidad bruta. Prefiere actuar antes que pensar demasiado.",
    rasgos: ["Impulsivo", "Valiente", "Líder nato", "Directo"],
    orden: 1,
  },
  {
    id: "tauro",
    nombre: "Tauro",
    simbolo: "♉",
    elemento: "Tierra",
    modalidad: "Fijo",
    planetaRegente: "Venus",
    fechas: "20 abr – 20 may",
    descripcion:
      "Búsqueda de estabilidad y placeres auténticos. Construye con paciencia y valora lo tangible.",
    rasgos: ["Sensual", "Persistente", "Práctico", "Leal"],
    orden: 2,
  },
  {
    id: "geminis",
    nombre: "Géminis",
    simbolo: "♊",
    elemento: "Aire",
    modalidad: "Mutable",
    planetaRegente: "Mercurio",
    fechas: "21 may – 20 jun",
    descripcion:
      "Mente ágil y sed de conexiones. Dialoga, aprende y adapta el relato según el contexto.",
    rasgos: ["Curioso", "Versátil", "Comunicativo", "Inquieto"],
    orden: 3,
  },
  {
    id: "cancer",
    nombre: "Cáncer",
    simbolo: "♋",
    elemento: "Agua",
    modalidad: "Cardinal",
    planetaRegente: "Luna",
    fechas: "21 jun – 22 jul",
    descripcion:
      "Hogar emocional y vínculos profundos. Nutre en silencio y percibe lo no dicho.",
    rasgos: ["Intuitivo", "Protector", "Emocional", "Memoria viva"],
    orden: 4,
  },
  {
    id: "leo",
    nombre: "Leo",
    simbolo: "♌",
    elemento: "Fuego",
    modalidad: "Fijo",
    planetaRegente: "Sol",
    fechas: "23 jul – 22 ago",
    descripcion:
      "Brillo y corazón amplio. Necesita ser visto para irradiar; lidera con calidez teatral.",
    rasgos: ["Creativo", "Generoso", "Dramático", "Orgulloso"],
    orden: 5,
  },
  {
    id: "virgo",
    nombre: "Virgo",
    simbolo: "♍",
    elemento: "Tierra",
    modalidad: "Mutable",
    planetaRegente: "Mercurio",
    fechas: "23 ago – 22 sep",
    descripcion:
      "Orden útil y mejora continua. Traduce el caos en procesos y detalles que importan.",
    rasgos: ["Analítico", "Servicial", "Perfeccionista", "Discreto"],
    orden: 6,
  },
  {
    id: "libra",
    nombre: "Libra",
    simbolo: "♎",
    elemento: "Aire",
    modalidad: "Cardinal",
    planetaRegente: "Venus",
    fechas: "23 sep – 22 oct",
    descripcion:
      "Balanza entre justicia y belleza. El arte de la pareja y el acuerdo sin perder elegancia.",
    rasgos: ["Diplomático", "Estético", "Indeciso", "Sociable"],
    orden: 7,
  },
  {
    id: "escorpio",
    nombre: "Escorpio",
    simbolo: "♏",
    elemento: "Agua",
    modalidad: "Fijo",
    planetaRegente: "Plutón / Marte",
    fechas: "23 oct – 21 nov",
    descripcion:
      "Profundidad y secretos compartidos solo con quien pasa la prueba de confianza.",
    rasgos: ["Intenso", "Reservado", "Transformador", "Magnético"],
    orden: 8,
  },
  {
    id: "sagitario",
    nombre: "Sagitario",
    simbolo: "♐",
    elemento: "Fuego",
    modalidad: "Mutable",
    planetaRegente: "Júpiter",
    fechas: "22 nov – 21 dic",
    descripcion: "Flecha hacia horizontes: viaje, sentido y humor que disuelve dogmas.",
    rasgos: ["Optimista", "Filosófico", "Inquieto", "Sincero"],
    orden: 9,
  },
  {
    id: "capricornio",
    nombre: "Capricornio",
    simbolo: "♑",
    elemento: "Tierra",
    modalidad: "Cardinal",
    planetaRegente: "Saturno",
    fechas: "22 dic – 19 ene",
    descripcion: "Escala con tiempo y método. El éxito es constancia, no solo destello.",
    rasgos: ["Ambicioso", "Responsable", "Reservado", "Estratega"],
    orden: 10,
  },
  {
    id: "acuario",
    nombre: "Acuario",
    simbolo: "♒",
    elemento: "Aire",
    modalidad: "Fijo",
    planetaRegente: "Urano / Saturno",
    fechas: "20 ene – 18 feb",
    descripcion:
      "Visión colectiva y futuro posible. La amistad puede ser tan íntima como el romance.",
    rasgos: ["Original", "Humanitario", "Distanciado", "Rebelde"],
    orden: 11,
  },
  {
    id: "piscis",
    nombre: "Piscis",
    simbolo: "♓",
    elemento: "Agua",
    modalidad: "Mutable",
    planetaRegente: "Neptuno / Júpiter",
    fechas: "19 feb – 20 mar",
    descripcion:
      "Límites difusos entre tú y el mundo: compasión, arte y misticismo en un solo oleaje.",
    rasgos: ["Empático", "Soñador", "Escapista", "Artístico"],
    orden: 12,
  },
];

export function assertSeedCoversAllIds(): void {
  const ids = new Set(SIGNS_SEED.map((s) => s.id));
  const expected: ZodiacSignId[] = [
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
  for (const id of expected) {
    if (!ids.has(id)) throw new Error(`Falta signo en seed: ${id}`);
  }
}
