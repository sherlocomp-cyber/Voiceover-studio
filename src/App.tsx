import { useCallback, useEffect, useMemo, useState } from "react";
import { createWebSpeechEngine } from "./tts/webSpeechEngine";
import type { VoiceInfo } from "./tts/types";

const SAMPLE =
  "Assalamualaikum warahmatullahi wabarakatuh. Hari ini kita belajar bahasa Arab di kelas tiga. Silakan dengarkan dengan saksama.";

const isEdge = typeof navigator !== "undefined" && /\sEdg\//.test(navigator.userAgent);

// Satu mesin untuk saat ini; daftar mesin lain akan ditambah setelah provider diputuskan (PHASE 3-4).
const engine = createWebSpeechEngine();

export default function App() {
  const [voices, setVoices] = useState<VoiceInfo[]>([]);
  const [voiceId, setVoiceId] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [text, setText] = useState(SAMPLE);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const supported = engine.isSupported();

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

  const shown = useMemo(() => {
    const list = showAll ? voices : voices.filter((v) => v.lang.toLowerCase().startsWith("id"));
    // suara online (Natural) ditaruh paling atas
    return [...list].sort((a, b) => Number(b.online) - Number(a.online));
  }, [voices, showAll]);

  // pilih otomatis suara terbaik jika belum ada pilihan valid
  useEffect(() => {
    if (shown.length && !shown.some((v) => v.id === voiceId)) setVoiceId(shown[0].id);
  }, [shown, voiceId]);

  const stop = useCallback(() => {
    engine.stop();
    setState("idle");
  }, []);

  const speak = () => {
    setError("");
    setState("speaking");
    engine.speak(
      text,
      { voiceId: voiceId || undefined, rate, pitch },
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

  const hasOnlineId = voices.some((v) => v.lang.toLowerCase().startsWith("id") && v.online);

  return (
    <main className="shell">
      <h1>Voiceover Studio</h1>
      <p>Professional Educational Text-to-Speech &amp; Audio Production Studio.</p>

      <section className="card">
        <h2>Baca dengan suara Edge</h2>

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
            (Ctrl+Shift+U) pada tab mana pun, tutup, lalu tekan tombol itu lagi. Suara ini muncul sebagai
            &quot;Microsoft Gadis Online (Natural)&quot; atau &quot;Microsoft Ardi Online (Natural)&quot;.
          </p>
        )}

        <label>
          Teks
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} />
        </label>

        <label>
          Suara
          <select value={voiceId} onChange={(e) => setVoiceId(e.target.value)} disabled={!shown.length}>
            {!shown.length && <option>Tidak ada suara Indonesia</option>}
            {shown.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({v.lang}){v.online ? " ★" : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Tampilkan semua
          bahasa (mis. Arab)
        </label>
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
          <button onClick={speak} disabled={!supported || !text.trim()}>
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
          Ini mode PREVIEW: suara diputar langsung oleh browser. Browser tidak menyediakan file audionya, jadi belum
          bisa diekspor ke MP3/WAV. Ekspor butuh mesin lain (lihat TTS_RESEARCH.md).
        </p>
      </section>
    </main>
  );
}
