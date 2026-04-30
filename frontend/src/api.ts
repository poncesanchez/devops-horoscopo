const base = import.meta.env.VITE_API_BASE ?? "";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${base}${path}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

export type SignListItem = {
  id: string;
  nombre: string;
  simbolo: string;
  fechas: string;
  elemento: string;
};

export type SignDetail = SignListItem & {
  modalidad: string;
  planetaRegente: string;
  rasgos: string[];
  descripcion: string;
};

export async function fetchSigns(): Promise<SignListItem[]> {
  const data = await getJson<{ signos: SignListItem[] }>("/api/signs");
  return data.signos;
}

export async function fetchSign(id: string): Promise<SignDetail> {
  const data = await getJson<{ signo: SignDetail }>(`/api/signs/${encodeURIComponent(id)}`);
  return data.signo;
}

export type Forecast = {
  signo: string;
  fecha: string;
  resumen: string;
  amor: string;
  trabajo: string;
  energia: number;
  suerte: number;
};

export async function fetchForecast(sign: string, fecha?: string): Promise<Forecast> {
  const q = fecha ? `?fecha=${encodeURIComponent(fecha)}` : "";
  const data = await getJson<{ pronostico: Forecast }>(
    `/api/forecast/${encodeURIComponent(sign)}${q}`,
  );
  return data.pronostico;
}

export type Compatibility = {
  signoA: string;
  signoB: string;
  porcentaje: number;
  descripcion: string;
  notas: string[];
};

export async function fetchCompatibility(a: string, b: string): Promise<Compatibility> {
  const data = await getJson<{ compatibilidad: Compatibility }>(
    `/api/compatibility/${encodeURIComponent(a)}/${encodeURIComponent(b)}`,
  );
  return data.compatibilidad;
}
