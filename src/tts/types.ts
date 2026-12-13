/**
 * Antarmuka mesin TTS yang netral terhadap provider.
 * Provider final BELUM diputuskan (lihat TTS_RESEARCH.md); kode UI hanya boleh bergantung pada file ini.
 */

export interface VoiceInfo {
  /** ID unik di dalam satu mesin. */
  id: string;
  name: string;
  /** Kode bahasa BCP-47, mis. "id-ID". */
  lang: string;
  /** Suara online/neural (kualitas lebih tinggi) atau suara lokal perangkat. */
  online: boolean;
}

export interface SpeakOptions {
  voiceId?: string;
  /** 0.5 - 2, default 1. */
  rate: number;
  /** 0.5 - 1.5, default 1. */
  pitch: number;
}

export interface SpeakHooks {
  onEnd: () => void;
  /** Dipanggil sekali bila gagal; pembacaan berhenti. */
  onError: (message: string) => void;
}

export interface TtsCapabilities {
  /** Bisa memutar suara langsung. */
  preview: boolean;
  /** Bisa menghasilkan data audio (Blob) untuk disimpan/diekspor. */
  exportAudio: boolean;
}

export interface TtsEngine {
  readonly id: string;
  readonly label: string;
  readonly capabilities: TtsCapabilities;

  isSupported(): boolean;
  listVoices(): VoiceInfo[];
  /** Mendaftar perubahan daftar suara (suara dimuat async). Mengembalikan fungsi berhenti-mendengar. */
  onVoicesChanged(cb: () => void): () => void;

  speak(text: string, options: SpeakOptions, hooks: SpeakHooks): void;
  pause(): void;
  resume(): void;
  stop(): void;

  /** Hanya ada jika capabilities.exportAudio true. */
  synthesize?(text: string, options: SpeakOptions): Promise<Blob>;

  /**
   * Memancing mesin memuat suara yang dimuat malas (mis. suara online Edge) lalu menunggu daftar stabil.
   * Harus dipanggil dari gestur pengguna (klik/tombol). Tidak menjamin suara baru muncul.
   */
  refreshVoices?(): Promise<void>;
}
