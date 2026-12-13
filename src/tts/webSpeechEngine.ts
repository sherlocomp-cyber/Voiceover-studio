import type { SpeakHooks, SpeakOptions, SpeakSegment, TtsEngine, VoiceInfo } from "./types";
import { splitSentences } from "./langDetect";

const hasSpeech = () => typeof window !== "undefined" && "speechSynthesis" in window;

const isOnlineVoice = (v: SpeechSynthesisVoice) => /online|natural/i.test(v.name);

export { splitSentences };

/**
 * Mesin berbasis Web Speech API. Di Microsoft Edge, daftar suaranya mencakup suara online "Natural".
 * Hanya PREVIEW: browser tidak memberi data audio, jadi tidak ada synthesize().
 */
export function createWebSpeechEngine(): TtsEngine {
  let runId = 0;

  const find = (id?: string) =>
    id ? window.speechSynthesis.getVoices().find((v) => v.voiceURI === id) : undefined;

  return {
    id: "web-speech",
    label: "Suara browser (Web Speech)",
    capabilities: { preview: true, exportAudio: false },

    isSupported: hasSpeech,

    listVoices(): VoiceInfo[] {
      if (!hasSpeech()) return [];
      return window.speechSynthesis.getVoices().map((v) => ({
        id: v.voiceURI,
        name: v.name,
        lang: v.lang,
        online: isOnlineVoice(v),
      }));
    },

    onVoicesChanged(cb) {
      if (!hasSpeech()) return () => {};
      window.speechSynthesis.addEventListener("voiceschanged", cb);
      return () => window.speechSynthesis.removeEventListener("voiceschanged", cb);
    },

    // Edge memuat suara online "Natural" secara malas. Ucapan senyap memancing pemuatan; lalu daftar dipantau
    // sampai jumlahnya stabil (maks ~4 detik). Hasil di perangkat nyata BELUM teruji.
    async refreshVoices() {
      if (!hasSpeech()) return;
      const synth = window.speechSynthesis;
      try {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        u.lang = "id-ID";
        synth.speak(u);
        setTimeout(() => synth.cancel(), 300);
      } catch {
        /* abaikan: pemanasan hanya upaya terbaik */
      }
      let last = -1;
      let stable = 0;
      for (let i = 0; i < 8 && stable < 2; i++) {
        await new Promise((r) => setTimeout(r, 500));
        const n = synth.getVoices().length;
        stable = n === last ? stable + 1 : 0;
        last = n;
      }
    },

    speak(input: string | SpeakSegment[], options: SpeakOptions, hooks: SpeakHooks) {
      if (!hasSpeech()) {
        hooks.onError("Browser tidak mendukung SpeechSynthesis.");
        return;
      }
      const base: SpeakSegment[] = typeof input === "string" ? [{ text: input }] : input;
      // Per kalimat, berurutan: menghindari suara online terpotong pada teks panjang.
      const queue = base.flatMap((seg) =>
        splitSentences(seg.text).map((t) => ({ ...seg, text: t, voiceId: seg.voiceId ?? options.voiceId })),
      );
      if (!queue.length) {
        hooks.onEnd();
        return;
      }
      window.speechSynthesis.cancel();
      const id = ++runId;

      const next = (i: number) => {
        if (id !== runId) return;
        if (i >= queue.length) {
          hooks.onEnd();
          return;
        }
        const item = queue[i];
        const voice = find(item.voiceId);
        const u = new SpeechSynthesisUtterance(item.text);
        if (voice) {
          u.voice = voice;
          u.lang = voice.lang;
        } else {
          u.lang = item.lang ?? "id-ID";
        }
        u.rate = options.rate;
        u.pitch = options.pitch;
        u.onend = () => next(i + 1);
        u.onerror = (e) => {
          if (id !== runId) return;
          if (e.error === "canceled" || e.error === "interrupted") return;
          runId++;
          hooks.onError(`Gagal membaca (${e.error}).`);
        };
        window.speechSynthesis.speak(u);
      };
      next(0);
    },

    pause() {
      if (hasSpeech()) window.speechSynthesis.pause();
    },
    resume() {
      if (hasSpeech()) window.speechSynthesis.resume();
    },
    stop() {
      runId++;
      if (hasSpeech()) window.speechSynthesis.cancel();
    },
  };
}
