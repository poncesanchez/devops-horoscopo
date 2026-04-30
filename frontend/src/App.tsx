import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  fetchCompatibility,
  fetchForecast,
  fetchSign,
  fetchSigns,
  type Compatibility,
  type Forecast,
  type SignDetail,
  type SignListItem,
} from "./api";

type View = "home" | "sign" | "forecast" | "match";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [signs, setSigns] = useState<SignListItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<SignDetail | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [forecastDate, setForecastDate] = useState(todayISO);
  const [matchA, setMatchA] = useState<string>("aries");
  const [matchB, setMatchB] = useState<string>("leo");
  const [compat, setCompat] = useState<Compatibility | null>(null);

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    fetchSigns()
      .then(setSigns)
      .catch((e: Error) => setListError(e.message))
      .finally(() => setLoadingList(false));
  }, []);

  const openSign = useCallback(async (id: string) => {
    setSelectedId(id);
    setView("sign");
    setErr(null);
    setBusy(true);
    setDetail(null);
    try {
      setDetail(await fetchSign(id));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, []);

  const loadForecast = useCallback(async () => {
    if (!selectedId) return;
    setErr(null);
    setBusy(true);
    setForecast(null);
    try {
      setForecast(await fetchForecast(selectedId, forecastDate));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, [selectedId, forecastDate]);

  const goForecast = useCallback(
    (id: string) => {
      setSelectedId(id);
      setForecastDate(todayISO());
      setView("forecast");
      setForecast(null);
    },
    [],
  );

  useEffect(() => {
    if (view !== "forecast" || !selectedId) return;
    void loadForecast();
  }, [view, selectedId, loadForecast]);

  const runMatch = useCallback(async () => {
    setErr(null);
    setBusy(true);
    setCompat(null);
    try {
      setCompat(await fetchCompatibility(matchA, matchB));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, [matchA, matchB]);

  useEffect(() => {
    if (view !== "match") return;
    void runMatch();
  }, [view, runMatch]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="stars fixed inset-0 z-0 opacity-70" aria-hidden />
      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-8 md:px-8">
        <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.35em] text-cosmic-accent/90">
              Oráculo digital
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Astra
            </h1>
            <p className="mt-2 max-w-md text-sm text-cosmic-moon/75">
              Signos, pronóstico simbólico del día y compatibilidad entre energías zodiacales.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <NavBtn active={view === "home"} onClick={() => setView("home")}>
              Inicio
            </NavBtn>
            <NavBtn active={view === "match"} onClick={() => setView("match")}>
              Compatibilidad
            </NavBtn>
          </nav>
        </header>

        {listError && (
          <p className="mb-6 rounded-lg border border-red-400/30 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            No se pudo cargar el catálogo: {listError}. ¿Está el backend en marcha (puerto 4000)?
          </p>
        )}

        {err && (
          <p className="mb-6 rounded-lg border border-amber-400/30 bg-amber-950/30 px-4 py-3 text-sm text-amber-100">
            {err}
          </p>
        )}

        {view === "home" && (
          <section>
            <h2 className="font-display text-xl text-cosmic-accent md:text-2xl">Los doce signos</h2>
            <p className="mb-8 mt-1 text-sm text-cosmic-moon/65">
              Elige un signo para ver su ficha. Desde ahí puedes consultar el pronóstico.
            </p>
            {loadingList ? (
              <p className="animate-pulse text-cosmic-moon/60">Cargando constelaciones…</p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {signs.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => void openSign(s.id)}
                      className="glass glow-ring group flex w-full flex-col items-start rounded-2xl p-4 text-left transition hover:border-cosmic-accent/40 hover:bg-white/10"
                    >
                      <span className="text-2xl transition group-hover:scale-110">{s.simbolo}</span>
                      <span className="mt-1 font-display text-lg text-white">{s.nombre}</span>
                      <span className="text-xs text-cosmic-moon/50">{s.fechas}</span>
                      <span className="mt-2 text-[10px] uppercase tracking-wider text-cosmic-cyan/90">
                        {s.elemento}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {view === "sign" && selectedId && (
          <section className="animate-float">
            <button
              type="button"
              onClick={() => setView("home")}
              className="mb-6 text-sm text-cosmic-accent underline-offset-4 hover:underline"
            >
              ← Volver al mapa
            </button>
            {busy && !detail && <p className="text-cosmic-moon/60">Leyendo cartas…</p>}
            {detail && (
              <article className="glass glow-ring rounded-3xl p-6 md:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <span className="text-5xl md:text-6xl">{detail.simbolo}</span>
                    <h2 className="font-display text-3xl text-white md:text-4xl">{detail.nombre}</h2>
                    <p className="text-sm text-cosmic-moon/60">{detail.fechas}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Tag>{detail.elemento}</Tag>
                    <Tag>{detail.modalidad}</Tag>
                    <Tag>{detail.planetaRegente}</Tag>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-cosmic-moon/85">{detail.descripcion}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {detail.rasgos.map((r) => (
                    <li
                      key={r}
                      className="rounded-full border border-cosmic-accent/25 bg-cosmic-accent/10 px-3 py-1 text-xs text-cosmic-accent"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => goForecast(selectedId)}
                    className="rounded-full bg-gradient-to-r from-cosmic-rose to-cosmic-nebula px-6 py-3 font-medium text-white shadow-lg shadow-purple-950/50 transition hover:brightness-110"
                  >
                    Pronóstico del día
                  </button>
                </div>
              </article>
            )}
          </section>
        )}

        {view === "forecast" && selectedId && (
          <section>
            <button
              type="button"
              onClick={() => setView("sign")}
              className="mb-6 text-sm text-cosmic-accent underline-offset-4 hover:underline"
            >
              ← Ficha del signo
            </button>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="block text-sm text-cosmic-moon/70">
                Fecha
                <input
                  type="date"
                  value={forecastDate}
                  onChange={(e) => setForecastDate(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-white sm:w-auto"
                />
              </label>
              <button
                type="button"
                onClick={() => void loadForecast()}
                className="rounded-full border border-cosmic-accent/50 px-5 py-2 text-sm text-cosmic-accent hover:bg-cosmic-accent/10"
              >
                Actualizar
              </button>
            </div>
            {busy && !forecast && <p className="text-cosmic-moon/60">Calculando tránsitos…</p>}
            {forecast && (
              <article className="glass rounded-3xl p-6 md:p-10">
                <h2 className="font-display text-2xl text-white">Pronóstico</h2>
                <p className="mt-1 text-sm text-cosmic-moon/55">
                  {forecast.signo} · {forecast.fecha}
                </p>
                <p className="mt-6 text-lg leading-relaxed text-cosmic-moon/90">{forecast.resumen}</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <h3 className="font-display text-sm uppercase tracking-widest text-cosmic-accent">
                      Amor
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cosmic-moon/80">{forecast.amor}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <h3 className="font-display text-sm uppercase tracking-widest text-cosmic-accent">
                      Trabajo
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cosmic-moon/80">{forecast.trabajo}</p>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-8">
                  <Meter label="Energía" value={forecast.energia} />
                  <Meter label="Suerte" value={forecast.suerte} />
                </div>
              </article>
            )}
          </section>
        )}

        {view === "match" && (
          <section>
            <button
              type="button"
              onClick={() => setView("home")}
              className="mb-6 text-sm text-cosmic-accent underline-offset-4 hover:underline"
            >
              ← Inicio
            </button>
            <h2 className="font-display text-2xl text-cosmic-accent md:text-3xl">Compatibilidad</h2>
            <p className="mt-1 max-w-xl text-sm text-cosmic-moon/65">
              Compara dos signos solares. El resultado es orientativo y simbólico.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
              <SignSelect label="Signo A" value={matchA} onChange={setMatchA} options={signs} />
              <span className="hidden text-cosmic-accent sm:block sm:pb-2">✦</span>
              <SignSelect label="Signo B" value={matchB} onChange={setMatchB} options={signs} />
              <button
                type="button"
                onClick={() => void runMatch()}
                disabled={busy}
                className="rounded-full bg-cosmic-accent/90 px-6 py-3 font-medium text-cosmic-void transition hover:bg-cosmic-accent disabled:opacity-50"
              >
                {busy ? "…" : "Calcular"}
              </button>
            </div>
            {compat && (
              <article className="glass mt-10 rounded-3xl p-6 md:p-10">
                <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-widest text-cosmic-moon/50">Match</p>
                    <p className="font-display text-2xl text-white">
                      {compat.signoA} <span className="text-cosmic-accent">×</span> {compat.signoB}
                    </p>
                  </div>
                  <div
                    className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-cosmic-accent/40 bg-gradient-to-br from-cosmic-nebula to-black"
                    style={{
                      boxShadow: `0 0 60px rgba(201, 162, 39, ${compat.porcentaje / 200})`,
                    }}
                  >
                    <span className="font-display text-3xl text-cosmic-accent">{compat.porcentaje}%</span>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-cosmic-moon/85">{compat.descripcion}</p>
                <ul className="mt-4 space-y-2 text-sm text-cosmic-moon/60">
                  {compat.notas.map((n) => (
                    <li key={n}>• {n}</li>
                  ))}
                </ul>
              </article>
            )}
          </section>
        )}

        <footer className="mt-20 border-t border-white/10 pt-8 text-center text-xs text-cosmic-moon/40">
          Astra — demo técnica. Los textos no sustituyen asesoramiento profesional.
        </footer>
      </div>
    </div>
  );
}

function NavBtn({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-medium transition ${
        active
          ? "bg-cosmic-accent text-cosmic-void"
          : "border border-white/15 text-cosmic-moon/80 hover:border-cosmic-accent/40 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-cosmic-moon/80">
      {children}
    </span>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-cosmic-moon/50">{label}</p>
      <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-black/40">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cosmic-cyan to-cosmic-accent transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-1 text-sm text-cosmic-accent">{value}</p>
    </div>
  );
}

const FALLBACK_SIGNS: SignListItem[] = [
  { id: "aries", nombre: "Aries", simbolo: "♈", fechas: "", elemento: "Fuego" },
  { id: "tauro", nombre: "Tauro", simbolo: "♉", fechas: "", elemento: "Tierra" },
  { id: "geminis", nombre: "Géminis", simbolo: "♊", fechas: "", elemento: "Aire" },
  { id: "cancer", nombre: "Cáncer", simbolo: "♋", fechas: "", elemento: "Agua" },
  { id: "leo", nombre: "Leo", simbolo: "♌", fechas: "", elemento: "Fuego" },
  { id: "virgo", nombre: "Virgo", simbolo: "♍", fechas: "", elemento: "Tierra" },
  { id: "libra", nombre: "Libra", simbolo: "♎", fechas: "", elemento: "Aire" },
  { id: "escorpio", nombre: "Escorpio", simbolo: "♏", fechas: "", elemento: "Agua" },
  { id: "sagitario", nombre: "Sagitario", simbolo: "♐", fechas: "", elemento: "Fuego" },
  { id: "capricornio", nombre: "Capricornio", simbolo: "♑", fechas: "", elemento: "Tierra" },
  { id: "acuario", nombre: "Acuario", simbolo: "♒", fechas: "", elemento: "Aire" },
  { id: "piscis", nombre: "Piscis", simbolo: "♓", fechas: "", elemento: "Agua" },
];

function SignSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: SignListItem[];
}) {
  const opts = options.length ? options : FALLBACK_SIGNS;
  return (
    <label className="block text-sm text-cosmic-moon/70">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full min-w-[160px] rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-white"
      >
        {opts.map((s) => (
          <option key={s.id} value={s.id}>
            {s.simbolo} {s.nombre}
          </option>
        ))}
      </select>
    </label>
  );
}
