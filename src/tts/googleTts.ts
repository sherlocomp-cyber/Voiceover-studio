/**
 * Google Cloud Text-to-Speech (OPSIONAL, untuk unduh MP3). Kunci API milik pengguna, diketik saat dipakai:
 * tidak disimpan dan tidak ikut di dalam kode.
 */
import type { Lang } from "./langDetect";

const API = "https://texttospeech.googleapis.com/v1";
const RATE_HZ = 24000;
/** Batas Google 5000 byte per permintaan; disisakan sedikit. */
const MAX_BYTES = 4500;

/** Google memakai ar-XA untuk bahasa Arab. */
export const GOOGLE_LANG: Record<Lang, string> = { id: "id-ID", en: "en-US", ar: "ar-XA" };

export interface Part {
  lang: Lang;
  text: string;
  /** Bagian dari scene berbeda tidak digabung, supaya ada jeda antar adegan. */
  scene?: number;
}

const bytes = (s: string) => new TextEncoder().encode(s).length;

/** Gabungkan bagian berurutan yang sebahasa, dan pecah per kata bila melebihi batas. */
export function toRequests(parts: Part[], max = MAX_BYTES): Part[] {
  const out: Part[] = [];
  for (const p of parts) {
    for (const word of p.text.split(/\s+/).filter(Boolean)) {
      const last = out[out.length - 1];
      if (last && last.lang === p.lang && last.scene === p.scene && bytes(`${last.text} ${word}`) <= max) last.text += ` ${word}`;
      else out.push({ lang: p.lang, text: word, scene: p.scene });
    }
  }
  return out;
}

async function call(path: string, key: string, body?: unknown) {
  const res = await fetch(`${API}/${path}`, {
    method: body ? "POST" : "GET",
    headers: { "x-goog-api-key": key, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Google TTS ${res.status}: ${json?.error?.message ?? "permintaan gagal"}`);
  return json;
}

export async function listGoogleVoices(key: string, lang: Lang): Promise<string[]> {
  const json = await call(`voices?languageCode=${GOOGLE_LANG[lang]}`, key);
  return ((json.voices ?? []) as { name: string }[]).map((v) => v.name).sort();
}

export interface ExportOptions {
  key: string;
  voices: Record<Lang, string>;
  rate: number;
  pitch: number;
  onProgress?: (done: number, total: number) => void;
}

/**
 * Sintesis tiap bagian, decode ke PCM, sambung, lalu encode ulang menjadi satu MP3 mono.
 * (Byte MP3 tidak disambung langsung karena hasilnya bisa rusak.)
 */
export async function exportMp3(parts: Part[], o: ExportOptions): Promise<Blob> {
  const requests = toRequests(parts);
  if (!requests.length) throw new Error("Belum ada teks.");
  const decoder = new OfflineAudioContext(1, 1, RATE_HZ);
  const pcm: Float32Array[] = [];
  const gap = new Float32Array(RATE_HZ / 4); // jeda 0,25 detik antar bagian

  for (let i = 0; i < requests.length; i++) {
    const r = requests[i];
    const name = o.voices[r.lang];
    const json = await call("text:synthesize", o.key, {
      input: { text: r.text },
      voice: { languageCode: GOOGLE_LANG[r.lang], ...(name ? { name } : {}) },
      audioConfig: {
        audioEncoding: "MP3",
        sampleRateHertz: RATE_HZ,
        speakingRate: o.rate,
        // Suara Chirp tidak menerima pengaturan nada. Skala UI 0,5-1,5 dipetakan ke -6..+6 semiton.
        ...(/chirp/i.test(name) || o.pitch === 1 ? {} : { pitch: (o.pitch - 1) * 12 }),
      },
    });
    const data = Uint8Array.from(atob(json.audioContent), (c) => c.charCodeAt(0));
    const audio = await decoder.decodeAudioData(data.buffer);
    if (i) pcm.push(gap);
    pcm.push(audio.getChannelData(0));
    o.onProgress?.(i + 1, requests.length);
  }

  const { Mp3Encoder } = await import("@breezystack/lamejs");
  const encoder = new Mp3Encoder(1, RATE_HZ, 128);
  const chunks: Uint8Array[] = [];
  for (const samples of pcm) {
    const ints = Int16Array.from(samples, (s) => Math.max(-1, Math.min(1, s)) * 0x7fff);
    chunks.push(encoder.encodeBuffer(ints));
  }
  chunks.push(encoder.flush());
  return new Blob(chunks as BlobPart[], { type: "audio/mpeg" });
}
