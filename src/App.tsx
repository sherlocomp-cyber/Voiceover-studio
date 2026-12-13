import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const SAMPLE =
  "Assalamualaikum warahmatullahi wabarakatuh. Hari ini kita belajar bahasa Arab di kelas tiga. Silakan dengarkan dengan saksama.";

const isEdge = typeof navigator !== "undefined" && /\sEdg\//.test(navigator.userAgent);
const hasSpeech = typeof window !== "undefined" && "speechSynthesis" in window;

// Suara online Edge biasanya bernama "... Online (Natural) ..."
const isEdgeOnline = (v: SpeechSynthesisVoice) => /online|natural/i.test(v.name);

function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?\n]+[.!?]*/g) ?? [];
  return parts.map((s) => s.trim()).filter(Boolean);
}

export default function App() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [text, setText] = useState(SAMPLE);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
  const [error, setError] = useState("");
  const runId = useRef(0);

  const loadVoices = useCallback(() => {
    if (!hasSpeech) return;
    setVoices(window.speechSynthesis.getVoices());
  }, []);

  useEffect(() => {
    if (!hasSpeech) return;
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [loadVoices]);

  const shown = useMemo(() => {
    const list = showAll ? voices : voices.filter((v) => v.lang.toLowerCase().startsWith("id"));
    // suara online (Natural) Edge ditaruh paling atas
    return [...list].sort((a, b) => Number(isEdgeOnline(b)) - Number(isEdgeOnline(a)));
  }, [voices, showAll]);

  // pilih otomatis suara terbaik jika belum ada pilihan valid
  useEffect(() => {
    if (shown.length && !shown.some((v) => v.voiceURI === voiceURI)) {
      setVoiceURI(shown[0].voiceURI);
    }
  }, [shown, voiceURI]);

  const stop = useCallback(() => {
    runId.current++;
    if (hasSpeech) window.speechSynthesis.cancel();
    setState("idle");
  }, []);

  const speak = useCallback(() => {
    if (!hasSpeech) return;
    setError("");
    const voice = voices.find((v) => v.voiceURI === voiceURI);
    const sentences = splitSentences(text);
    if (!sentences.length) return;

    window.speechSynthesis.cancel();
    const id = ++runId.current;
    setState("speaking");

    // Per kalimat, berurutan: menghindari suara online terpotong pada teks panjang.
    const next = (i: number) => {
      if (id !== runId.current) return;
      if (i >= sentences.length) {
        setState("idle");
        return;
      }
      const u = new SpeechSynthesisUtterance(sentences[i]);
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      } else {
        u.lang = "id-ID";
      }
      u.rate = rate;
      u.pitch = pitch;
      u.onend = () => next(i + 1);
      u.onerror = (e) => {
        if (id !== runId.current) return;
        if (e.error === "canceled" || e.error === "interrupted") return;
        setError(`Gagal membaca (${e.error}).`);
        setState("idle");
      };
      window.speechSynthesis.speak(u);
    };
    next(0);
  }, [voices, voiceURI, text, rate, pitch]);

  const pauseResume = () => {
    if (state === "speaking") {
      window.speechSynthesis.pause();
      setState("paused");
    } else if (state === "paused") {
      window.speechSynthesis.resume();
      setState("speaking");
    }
  };

  const hasOnline = voices.some((v) => v.lang.toLowerCase().startsWith("id") && isEdgeOnline(v));

  return (
    <main className="shell">
      <h1>Voiceover Studio</h1>
      <p>Professional Educational Text-to-Speech &amp; Audio Production Studio.</p>

      <section className="card">
        <h2>Baca dengan suara Edge</h2>

        {!hasSpeech && <p className="warn">Browser ini tidak mendukung SpeechSynthesis.</p>}
        {hasSpeech && !isEdge && (
          <p className="warn">
            Buka di Microsoft Edge untuk memakai suara online Edge (Natural). Di browser ini hanya suara bawaan
            perangkat yang tersedia.
          </p>
        )}
        {hasSpeech && isEdge && voices.length > 0 && !hasOnline && (
          <p className="warn">
            Suara Indonesia online (Natural) belum terdeteksi. Pastikan terhubung ke internet, lalu muat ulang
            halaman. Suara ini biasanya muncul sebagai &quot;Microsoft Gadis Online (Natural)&quot; atau &quot;Microsoft
            Ardi Online (Natural)&quot;.
          </p>
        )}

        <label>
          Teks
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} />
        </label>

        <label>
          Suara
          <select value={voiceURI} onChange={(e) => setVoiceURI(e.target.value)} disabled={!shown.length}>
            {!shown.length && <option>Tidak ada suara Indonesia</option>}
            {shown.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} ({v.lang}){isEdgeOnline(v) ? " ★" : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Tampilkan semua
          bahasa (mis. Arab)
        </label>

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
          <button onClick={speak} disabled={!hasSpeech || !text.trim()}>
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
