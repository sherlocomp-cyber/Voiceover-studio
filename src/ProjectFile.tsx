import { useRef, useState } from "react";
import type { LangMode } from "./tts/langDetect";

export interface Project {
  scenes: string[];
  mode: LangMode;
  rate: number;
  pitch: number;
}

const num = (v: unknown, min: number, max: number) => (typeof v === "number" && v >= min && v <= max ? v : 1);

/** Baca isi file cadangan; melempar galat bila bukan proyek yang valid. */
function parseProject(json: string): Project {
  const d = JSON.parse(json);
  if (!Array.isArray(d?.scenes) || !d.scenes.length || !d.scenes.every((s: unknown) => typeof s === "string"))
    throw new Error("bukan file proyek");
  return {
    scenes: d.scenes,
    mode: ["auto", "id", "en", "ar"].includes(d.mode) ? d.mode : "auto",
    rate: num(d.rate, 0.5, 2),
    pitch: num(d.pitch, 0.5, 1.5),
  };
}

/** Simpan naskah ke file .json dan buka kembali. Kunci API tidak pernah ikut. */
export default function ProjectFile({ project, onLoad }: { project: Project; onLoad: (p: Project) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  const save = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `voiceover-proyek-${new Date().toLocaleDateString("sv")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const open = async (file?: File) => {
    if (!file) return;
    setError("");
    try {
      const next = parseProject(await file.text());
      if (window.confirm("Ganti semua scene yang sekarang dengan isi file ini?")) onLoad(next);
    } catch {
      setError("File itu tidak bisa dibuka sebagai proyek Voiceover Studio.");
    }
  };

  return (
    <>
      <div className="row">
        <button type="button" onClick={save}>
          Simpan proyek ke file
        </button>
        <button type="button" onClick={() => input.current?.click()}>
          Buka file proyek
        </button>
        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(e) => {
            void open(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {error && <p className="warn">{error}</p>}
    </>
  );
}
