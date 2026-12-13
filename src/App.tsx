import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import GooglePanel from "./GooglePanel";
import ProjectFile from "./ProjectFile";
import SceneBar from "./SceneBar";
import { createWebSpeechEngine } from "./tts/webSpeechEngine";
import type { SpeakSegment, VoiceInfo } from "./tts/types";
import { LANGS, segmentByLanguage, voiceMatchesLang } from "./tts/langDetect";
import type { Lang, LangMode } from "./tts/langDetect";

const SAMPLE =
  "Assalamualaikum warahmatullahi wabarakatuh. Hari ini kita belajar kosakata baru di kelas tiga. " +
  "كَلِمَةٌ جَدِيدَةٌ. In English, this word means a new word. Silakan ulangi sambil mendengarkan.";

const isEdge = typeof navigator !== "undefined" && /\sEdg\//.test(navigator.userAgent);

// Satu mesin untuk saat ini; daftar mesin lain akan ditambah setelah provider diputuskan (PHASE 3-4).
const engine = createWebSpeechEngine();

const langLabel = (l: Lang) => LANGS.find((x) => x.code === l)!.label;
const langBcp47 = (l: Lang) => LANGS.find((x) => x.code === l)!.bcp47;

type VoiceIds = Record<Lang, string>;
const EMPTY_IDS: VoiceIds = { id: "", en: "", ar: "" };

// Teks dan pengaturan disimpan di browser ini saja. Kunci API Google sengaja TIDAK ikut disimpan.
const STORE_KEY = "voiceover-studio:v1";
type Saved = Partial<{ text: string; scenes: string[]; active: number; mode: LangMode; rate: number; pitch: number; voiceIds: VoiceIds }>;

function loadSaved(): Saved {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

const saved = loadSaved();

export default function App() {
  const [voices, setVoices] = useState<VoiceInfo[]>([]);
  const [voiceIds, setVoiceIds] = useState<VoiceIds>({ ...EMPTY_IDS, ...saved.voiceIds });
  const [mode, setMode] = useState<LangMode>(saved.mode ?? "auto");
  // Data lama hanya punya `text`; jadikan Scene 1.
  const [scenes, setScenes] = useState<string[]>(saved.scenes?.length ? saved.scenes : [saved.text ?? SAMPLE]);
  const [active, setActive] = useState(Math.min(saved.active ?? 0, scenes.length - 1));
  const text = scenes[active];
  const setText = (value: string) => setScenes((all) => all.map((s, i) => (i === active ? value : s)));
  const [rate, setRate] = useState(saved.rate ?? 1);
  const [pitch, setPitch] = useState(saved.pitch ?? 1);
  const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const supported = engine.isSupported();
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Bungkus teks yang diblok dengan penanda bahasa; penanda lama di dalam blok dibuang agar tidak bertumpuk.
  const tagSelection = (l: Lang) => {
    const el = textRef.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const inner = text.slice(a, b).replace(/\[\/?(ar|en|id)\]/gi, "");
    // Bila blok sudah diapit penanda, ganti penandanya.
    const before = text.slice(0, a).replace(/\[(ar|en|id)\]$/i, "");
    const after = text.slice(b).replace(/^\[\/(ar|en|id)\]/i, "");
    setText(`${before}[${l}]${inner}[/${l}]${after}`);
    requestAnimationFrame(() => {
      el.focus();
      const start = before.length + l.length + 2;
      el.setSelectionRange(start, start + inner.length);
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ scenes, active, mode, rate, pitch, voiceIds }));
    } catch {
      /* penyimpanan diblokir atau penuh: aplikasi tetap jalan */
    }
  }, [scenes, active, mode, rate, pitch, voiceIds]);

  const loadVoices = useCallback(() => setVoices(engine.listVoices()), []);

  const refresh = useCallback(async () => {
    if (!engine.refreshVoices) return;
    setRefreshing(true);
    await engine.refreshVoices();
    loadVoices();
    setRefreshing(false);
  }, [loadVoices]);

  // Pemanasan otomatis pada interaksi pertama (gestur pengguna), khusus Edge.
  useEffect(() => {
    if (!supported || !isEdge) return;
    const once = () => void refresh();
    window.addEventListener("pointerdown", once, { once: true });
    return () => window.removeEventListener("pointerdown", once);
  }, [supported, refresh]);

  useEffect(() => {
    if (!supported) return;
    loadVoices();
    const off = engine.onVoicesChanged(loadVoices);
    return () => {
      off();
      engine.stop();
    };
  }, [supported, loadVoices]);

  // Daftar suara per bahasa; suara online (Natural) paling atas.
  const byLang = useMemo(() => {
    const result = { id: [], en: [], ar: [] } as Record<Lang, VoiceInfo[]>;
    for (const l of LANGS) {
      result[l.code] = voices
        .filter((v) => voiceMatchesLang(v.lang, l.code))
        .sort((a, b) => Number(b.online) - Number(a.online));
    }
    return result;
  }, [voices]);

  // Pilih otomatis suara terbaik per bahasa bila pilihan kosong atau sudah tidak ada.
  useEffect(() => {
    setVoiceIds((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const l of LANGS) {
        const list = byLang[l.code];
        // Daftar suara dimuat belakangan: jangan hapus pilihan tersimpan selagi masih kosong.
        if (!list.length) continue;
        const ok = list.some((v) => v.id === prev[l.code]);
        const want = ok ? prev[l.code] : list[0].id;
        if (want !== prev[l.code]) {
          next[l.code] = want;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [byLang]);

  const segments = useMemo(() => segmentByLanguage(text, mode), [text, mode]);

  const stop = useCallback(() => {
    engine.stop();
    setState("idle");
  }, []);

  const changeScenes = (next: string[], index: number) => {
    stop();
    setScenes(next);
    setActive(index);
  };

  const sceneParts = useMemo(() => segments.map((s) => ({ ...s, scene: active })), [segments, active]);
  const allParts = useMemo(
    () => scenes.flatMap((t, i) => segmentByLanguage(t, mode).map((s) => ({ ...s, scene: i }))),
    [scenes, mode],
  );

  const speak = () => {
    setError("");
    const queue: SpeakSegment[] = segments.map((s) => ({
      text: s.text,
      voiceId: voiceIds[s.lang] || undefined,
      lang: langBcp47(s.lang),
    }));
    setState("speaking");
    engine.speak(
      queue,
      { rate, pitch },
      {
        onEnd: () => setState("idle"),
        onError: (msg) => {
          setError(msg);
          setState("idle");
        },
      },
    );
  };

  const pauseResume = () => {
    if (state === "speaking") {
      engine.pause();
      setState("paused");
    } else if (state === "paused") {
      engine.resume();
      setState("speaking");
    }
  };

  const hasOnlineId = byLang.id.some((v) => v.online);
  // Bahasa yang dipakai teks tetapi belum punya suara di perangkat.
  const missing = useMemo(
    () => LANGS.filter((l) => segments.some((s) => s.lang === l.code) && !byLang[l.code].length),
    [segments, byLang],
  );

  return (
    <main className="shell">
      <h1>Voiceover Studio</h1>
      <p>Professional Educational Text-to-Speech &amp; Audio Production Studio.</p>

      <section className="card">
        <h2>Baca teks 3 bahasa (Arab, Inggris, Indonesia)</h2>

        {!supported && <p className="warn">Browser ini tidak mendukung SpeechSynthesis.</p>}
        {supported && !isEdge && (
          <p className="warn">
            Buka di Microsoft Edge untuk memakai suara online Edge (Natural). Di browser ini hanya suara bawaan
            perangkat yang tersedia.
          </p>
        )}
        {supported && isEdge && voices.length > 0 && !hasOnlineId && (
          <p className="warn">
            Suara Indonesia online (Natural) belum terdeteksi. Di Edge, suara ini baru dimuat setelah fitur Read Aloud
            dipakai sekali: tekan &quot;Muat ulang suara&quot; di bawah. Jika tetap kosong, buka Read Aloud
            (Ctrl+Shift+U) pada tab mana pun, tutup, lalu tekan tombol itu lagi.
          </p>
        )}
        {supported && missing.length > 0 && (
          <p className="warn">
            Belum ada suara {missing.map((l) => l.label).join(" dan ")} di perangkat ini, jadi bagian itu akan dibaca
            dengan suara bawaan yang mungkin salah bahasa. Coba &quot;Muat ulang suara&quot; atau tambah paket
            suara/bahasa di pengaturan sistem.
          </p>
        )}

        <ProjectFile
          project={{ scenes, mode, rate, pitch }}
          onLoad={(p) => {
            changeScenes(p.scenes, 0);
            setMode(p.mode);
            setRate(p.rate);
            setPitch(p.pitch);
          }}
        />

        <SceneBar scenes={scenes} active={active} onChange={changeScenes} />

        <label>
          Teks (boleh campur Arab, Inggris, dan Indonesia)
          <textarea ref={textRef} value={text} onChange={(e) => setText(e.target.value)} rows={7} dir="auto" />
        </label>
        <div className="row">
          {LANGS.map((l) => (
            <button key={l.code} type="button" onClick={() => tagSelection(l.code)}>
              Tandai {l.label}
            </button>
          ))}
          <span className="note">{segments.reduce((n, s) => n + s.text.length, 0).toLocaleString("id-ID")} karakter</span>
        </div>

        <label>
          Bahasa
          <select value={mode} onChange={(e) => setMode(e.target.value as LangMode)}>
            <option value="auto">Otomatis (ganti bahasa sendiri)</option>
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                Paksa semua: {l.label}
              </option>
            ))}
          </select>
        </label>

        <div className="segments" aria-label="Hasil deteksi bahasa">
          {segments.length === 0 && <span className="note">Belum ada teks.</span>}
          {segments.map((s, i) => (
            <span key={i} className={`seg seg-${s.lang}`} dir="auto">
              <b>{s.lang.toUpperCase()}</b> {s.text}
            </span>
          ))}
        </div>

        {LANGS.map((l) => (
          <label key={l.code}>
            Suara {l.label}
            <select
              value={voiceIds[l.code]}
              onChange={(e) => setVoiceIds((p) => ({ ...p, [l.code]: e.target.value }))}
              disabled={!byLang[l.code].length}
            >
              {!byLang[l.code].length && <option>Tidak ada suara {l.label}</option>}
              {byLang[l.code].map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.lang}){v.online ? " ★" : ""}
                </option>
              ))}
            </select>
          </label>
        ))}

        {engine.refreshVoices && (
          <div className="row">
            <button onClick={() => void refresh()} disabled={refreshing || !supported}>
              {refreshing ? "Memuat…" : "↻ Muat ulang suara"}
            </button>
          </div>
        )}

        <div className="row">
          <label>
            Kecepatan {rate.toFixed(1)}×
            <input type="range" min={0.5} max={2} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} />
          </label>
          <label>
            Nada {pitch.toFixed(1)}
            <input type="range" min={0.5} max={1.5} step={0.1} value={pitch} onChange={(e) => setPitch(+e.target.value)} />
          </label>
        </div>

        <div className="row">
          <button onClick={speak} disabled={!supported || !segments.length}>
            ▶ Bacakan
          </button>
          <button onClick={pauseResume} disabled={state === "idle"}>
            {state === "paused" ? "Lanjut" : "Jeda"}
          </button>
          <button onClick={stop} disabled={state === "idle"}>
            ■ Berhenti
          </button>
        </div>

        {error && <p className="warn">{error}</p>}
        <p className="note">
          Deteksi bahasa memakai aturan sederhana: huruf Arab selalu bahasa Arab; teks Latin dinilai Inggris atau
          Indonesia dari kata-kata umum, dan mengikuti bahasa sebelumnya jika tidak jelas. Cek kotak hasil deteksi di
          atas; jika salah, pakai &quot;Paksa semua&quot; atau bungkus bagian tertentu dengan penanda, mis.
          [en]Doctor[/en], [ar]…[/ar], [id]…[/id]. Ini mode PREVIEW: browser tidak menyediakan file audionya,
          jadi suara Edge tidak bisa diunduh. Untuk file MP3, pakai bagian Google Cloud di bawah.
        </p>
      </section>

      <GooglePanel
        parts={sceneParts}
        allParts={scenes.length > 1 ? allParts : undefined}
        scene={active + 1}
        rate={rate}
        pitch={pitch}
      />
    </main>
  );
}
