/**
 * Deteksi bahasa per bagian teks untuk tiga bahasa: Arab, Inggris, Indonesia.
 *
 * Cara kerja (heuristik, BUKAN model bahasa; akurasi pada teks nyata belum diuji luas):
 * 1. Penanda manual [ar]...[/ar], [en]...[/en], [id]...[/id] selalu menang atas deteksi.
 * 2. Sisanya dipecah per kalimat (titik, tanda tanya/seru, baris baru, termasuk tanda baca Arab).
 * 3. Di dalam kalimat, huruf berskrip Arab dan huruf Latin dipisah menjadi bagian sendiri.
 *    Skrip Arab selalu dianggap bahasa Arab.
 * 4. Bagian Latin dinilai Inggris atau Indonesia dengan menghitung kata umum (stopword) tiap bahasa.
 *    Jika seri atau tidak ada petunjuk, bagian itu mengikuti bahasa Latin sebelumnya (awal teks: Indonesia).
 * Bagian tanpa huruf (angka/tanda baca saja) digabung ke bagian tetangganya.
 */

export type Lang = "ar" | "en" | "id";
export type LangMode = Lang | "auto";

export const LANGS: { code: Lang; label: string; bcp47: string }[] = [
  { code: "id", label: "Indonesia", bcp47: "id-ID" },
  { code: "en", label: "Inggris", bcp47: "en-US" },
  { code: "ar", label: "Arab", bcp47: "ar-SA" },
];

export interface LangSegment {
  text: string;
  lang: Lang;
}

const ARABIC_LETTER = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN_LETTER = /[A-Za-z\u00C0-\u024F]/;

const ID_WORDS = new Set(
  (
    "yang dan di ke dari untuk dengan ini itu adalah pada dalam akan tidak saya kita kami anda atau juga sudah " +
    "bisa ada oleh para kelas hari belajar silakan dengarkan bahasa arti artinya kata mari apa siapa bagaimana " +
    "karena agar sebagai saat setiap banyak lebih sekarang nanti kemudian lalu jadi namun tetapi sangat sekali " +
    "mereka dia kamu bapak ibu siswa anak anak-anak ulangi ucapkan baca tulis hafal contoh pertanyaan jawaban " +
    "dokter guru sekolah murid buku pasien perawat petani sopir polisi pensil"
  ).split(" "),
);

const EN_WORDS = new Set(
  (
    "the and of to in is are was were for with that this it on as at by be from or an a you we they i my your " +
    "our have has will can not what how why today hello hi welcome thank thanks good morning lesson class word " +
    "words means meaning say repeat listen please read write learn new example question answer he she his her " +
    "there here when where which who if then but so very now next doctor teacher student school book pen pencil " +
    "hospital nurse patient engineer farmer driver police chef"
  ).split(" "),
);

// Titik yang BUKAN akhir kalimat: di antara angka, setelah gelar, "No./hlm." sebelum angka,
// dan "dll./dsb./dst./dkk." bila kalimatnya jelas berlanjut (huruf kecil atau koma sesudahnya).
const INNER_DOT =
  /(?<=\d)\.(?=\d)|(?<=\b(?:[Dd]r|[Dd]rs|[Pp]rof|[Mm]r|[Mm]rs|Hj|KH)\b)\.(?=[ \t])|(?<=\bH)\.(?=[ \t]+\p{Lu})|(?<=\b(?:[Nn]o|hlm|[Hh]al))\.(?=[ \t]*\d)|(?<=\b(?:dll|dsb|dst|dkk))\.(?=[ \t]*[\p{Ll},;)])/gu;
const HELD_DOT = String.fromCharCode(0xe000);

/** Pecah teks menjadi kalimat (mendukung tanda baca Arab). */
export function splitSentences(text: string): string[] {
  const parts = text.replace(INNER_DOT, HELD_DOT).match(/[^.!?\u061F\u06D4\n]+[.!?\u061F\u06D4]*/g) ?? [];
  return parts.map((s) => s.split(HELD_DOT).join(".").trim()).filter(Boolean);
}

const hasLetterOrDigit = (s: string) => /[\p{L}\p{N}]/u.test(s);

/** Skor bahasa Latin: positif = Inggris, negatif = Indonesia, 0 = tidak jelas. */
function latinScore(text: string): number {
  const words = text.toLowerCase().match(/[a-z\u00C0-\u024F'-]+/g) ?? [];
  let en = 0;
  let id = 0;
  for (const w of words) {
    const clean = w.replace(/^['-]+|['-]+$/g, "");
    if (EN_WORDS.has(clean)) en++;
    if (ID_WORDS.has(clean)) id++;
  }
  return en - id;
}

interface Run {
  script: "ar" | "latin" | null;
  text: string;
}

/** Pecah satu kalimat menjadi bagian berdasarkan skrip. */
function splitByScript(sentence: string): Run[] {
  const runs: Run[] = [];
  let cur: Run = { script: null, text: "" };
  for (const ch of sentence) {
    const script = ARABIC_LETTER.test(ch) ? "ar" : LATIN_LETTER.test(ch) ? "latin" : null;
    if (script && cur.script && script !== cur.script) {
      runs.push(cur);
      cur = { script, text: ch };
    } else {
      if (script && !cur.script) cur.script = script;
      cur.text += ch;
    }
  }
  if (cur.text) runs.push(cur);

  // Bagian tanpa huruf digabung ke bagian sebelumnya (atau berikutnya jika di awal).
  const merged: Run[] = [];
  let carry = "";
  for (const r of runs) {
    if (!r.script) {
      if (merged.length) merged[merged.length - 1].text += r.text;
      else carry += r.text;
    } else {
      merged.push({ script: r.script, text: carry + r.text });
      carry = "";
    }
  }
  if (carry && !merged.length) merged.push({ script: null, text: carry });
  return merged;
}

/** Deteksi otomatis untuk teks tanpa penanda; hasil ditambahkan ke `out`. */
function detectInto(text: string, out: LangSegment[], state: { lastLatin: Lang }): void {
  for (const sentence of splitSentences(text)) {
    for (const run of splitByScript(sentence)) {
      if (!hasLetterOrDigit(run.text)) continue;
      let lang: Lang;
      if (run.script === "ar") {
        lang = "ar";
      } else {
        const score = run.script === "latin" ? latinScore(run.text) : 0;
        lang = score > 0 ? "en" : score < 0 ? "id" : state.lastLatin;
        state.lastLatin = lang;
      }
      const t = run.text.trim();
      const prev = out[out.length - 1];
      // Potongan sangat pendek dari bahasa yang sama menempel ke potongan sebelumnya.
      if (prev && prev.lang === lang && t.length < 3) {
        prev.text += " " + t;
      } else {
        out.push({ text: t, lang });
      }
    }
  }
}

/**
 * Pecah teks menjadi bagian-bagian berbahasa.
 * mode "auto" mendeteksi per bagian; bahasa tertentu memaksa semua bagian memakai bahasa itu.
 */
export function segmentByLanguage(text: string, mode: LangMode = "auto"): LangSegment[] {
  if (mode !== "auto") {
    return splitSentences(text)
      .filter(hasLetterOrDigit)
      .map((s) => ({ text: s, lang: mode }));
  }

  const out: LangSegment[] = [];
  const state = { lastLatin: "id" as Lang };
  const tagRe = /\[(ar|en|id)\]([\s\S]*?)\[\/\1\]/gi;
  let pos = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(text))) {
    detectInto(text.slice(pos, m.index), out, state);
    const forced = m[1].toLowerCase() as Lang;
    for (const s of splitSentences(m[2]).filter(hasLetterOrDigit)) out.push({ text: s, lang: forced });
    if (forced !== "ar") state.lastLatin = forced;
    pos = m.index + m[0].length;
  }
  detectInto(text.slice(pos), out, state);
  return out;
}

/** Cocokkan kode bahasa suara (mis. "id-ID", "en-GB", "ar-SA") dengan Lang. */
export function voiceMatchesLang(voiceLang: string, lang: Lang): boolean {
  const l = voiceLang.toLowerCase().replace("_", "-");
  if (lang === "id") return l.startsWith("id") || l.startsWith("in-");
  return l.startsWith(lang);
}
