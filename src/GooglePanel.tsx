import { useEffect, useState } from "react";
import { exportMp3, listGoogleVoices } from "./tts/googleTts";
import type { Part } from "./tts/googleTts";
import { LANGS } from "./tts/langDetect";
import type { Lang } from "./tts/langDetect";

const NO_VOICES: Record<Lang, string[]> = { id: [], en: [], ar: [] };
const NO_CHOICE: Record<Lang, string> = { id: "", en: "", ar: "" };

interface Props {
  parts: Part[];
  /** Ada hanya bila scene lebih dari satu. */
  allParts?: Part[];
  scene: number;
  rate: number;
  pitch: number;
}

export default function GooglePanel({ parts, allParts, scene, rate, pitch }: Props) {
  const [all, setAll] = useState(false);
  const selected = all && allParts ? allParts : parts;
  const [key, setKey] = useState("");
  const [voices, setVoices] = useState(NO_VOICES);
  const [choice, setChoice] = useState(NO_CHOICE);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");

  // Hasil lama dibuang bila teks atau pengaturan berubah, supaya tidak salah unduh.
  useEffect(() => setUrl(""), [selected, rate, pitch, choice]);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const run = async (job: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setStatus("");
    try {
      await job();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  const loadVoices = () =>
    run(async () => {
      const lists = await Promise.all(LANGS.map((l) => listGoogleVoices(key, l.code)));
      setVoices(Object.fromEntries(LANGS.map((l, i) => [l.code, lists[i]])) as Record<Lang, string[]>);
      setStatus("Daftar suara dimuat.");
    });

  const create = () =>
    run(async () => {
      const blob = await exportMp3(selected, {
        key,
        voices: choice,
        rate,
        pitch,
        onProgress: (d, t) => setStatus(`Membuat suara ${d}/${t}…`),
      });
      setUrl(URL.createObjectURL(blob));
      setStatus("MP3 siap.");
    });

  const fileName = all && allParts ? "voiceover-semua.mp3" : `voiceover-scene-${scene}.mp3`;

  return (
    <details className="card">
      <summary>Unduh MP3 dengan Google Cloud (opsional)</summary>
      <p className="note">
        Perlu kunci API Google Cloud milik Anda (Text-to-Speech API aktif dan billing menyala; di atas kuota gratis akan
        ditagih). Kunci tidak disimpan: hilang saat halaman ditutup. Teks Anda dikirim ke Google. Suaranya berbeda dari
        suara Edge.
      </p>
      <label>
        Kunci API
        <input type="password" autoComplete="off" value={key} onChange={(e) => setKey(e.target.value.trim())} />
      </label>
      <div className="row">
        <button onClick={() => void loadVoices()} disabled={!key || busy}>
          Muat daftar suara
        </button>
      </div>
      {LANGS.map((l) => (
        <label key={l.code}>
          Suara Google {l.label}
          <select value={choice[l.code]} onChange={(e) => setChoice((p) => ({ ...p, [l.code]: e.target.value }))}>
            <option value="">Bawaan Google</option>
            {voices[l.code].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      ))}
      {allParts && (
        <label className="inline">
          <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
          Gabungkan semua scene menjadi satu MP3
        </label>
      )}
      <div className="row">
        <button onClick={() => void create()} disabled={!key || !selected.length || busy}>
          {busy ? "Memproses…" : "Buat MP3"}
        </button>
      </div>
      {status && <p className="note">{status}</p>}
      {error && <p className="warn">{error}</p>}
      {url && (
        <>
          <audio controls src={url} />
          <a href={url} download={fileName}>
            ⬇ Unduh {fileName}
          </a>
        </>
      )}
    </details>
  );
}
