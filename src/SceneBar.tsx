interface Props {
  scenes: string[];
  active: number;
  onChange: (scenes: string[], active: number) => void;
}

/** Daftar adegan video: pilih, tambah, pindah urutan, hapus. */
export default function SceneBar({ scenes, active, onChange }: Props) {
  const move = (step: number) => {
    const next = [...scenes];
    [next[active], next[active + step]] = [next[active + step], next[active]];
    onChange(next, active + step);
  };

  const remove = () => {
    if (scenes[active].trim() && !window.confirm(`Hapus Scene ${active + 1}? Teksnya tidak bisa dikembalikan.`)) return;
    const next = scenes.filter((_, i) => i !== active);
    onChange(next, Math.min(active, next.length - 1));
  };

  return (
    <div className="scenes">
      <div className="row">
        {scenes.map((_, i) => (
          <button key={i} type="button" aria-pressed={i === active} onClick={() => onChange(scenes, i)}>
            Scene {i + 1}
          </button>
        ))}
        <button type="button" onClick={() => onChange([...scenes, ""], scenes.length)}>
          + Tambah
        </button>
      </div>
      <div className="row">
        <button type="button" onClick={() => move(-1)} disabled={active === 0}>
          ← Geser
        </button>
        <button type="button" onClick={() => move(1)} disabled={active === scenes.length - 1}>
          Geser →
        </button>
        <button type="button" onClick={remove} disabled={scenes.length === 1}>
          Hapus scene
        </button>
      </div>
    </div>
  );
}
