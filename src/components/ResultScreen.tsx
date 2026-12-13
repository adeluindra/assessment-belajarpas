import { questions } from "@/data/questions";
import { styleInfo } from "@/data/learningStyles";
import { STYLES } from "@/lib/scoring";
import { QuizResult } from "@/types/quiz";
import Card from "./Card";

interface ResultScreenProps {
  name: string;
  result: QuizResult;
  onRestart: () => void;
}

export default function ResultScreen({ name, result, onRestart }: ResultScreenProps) {
  const { scores, dominant } = result;
  const total = questions.length;
  const isTie = dominant.length > 1;
  const title = dominant.map((s) => styleInfo[s].label).join(" + ");

  // Jika seri, ambil 2 tips dari tiap kategori agar daftarnya tidak terlalu panjang
  const tips = dominant.flatMap((s) =>
    isTie ? styleInfo[s].tips.slice(0, 2) : styleInfo[s].tips
  );

  return (
    <Card>
      <p className="text-center text-slate-600">
        Halo, <span className="font-bold text-slate-900">{name}</span>! Hasil kuismu:
      </p>

      <div className="mt-4 text-center">
        <div className="text-5xl" aria-hidden="true">
          {dominant.map((s) => styleInfo[s].emoji).join(" ")}
        </div>
        <h2 className="mt-3 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
          {title}
        </h2>
        <p className="mt-1 text-sm font-semibold text-violet-800">
          {isTie ? "Preferensi gabungan" : "Gaya belajar dominan"}
        </p>
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-slate-900">Distribusi skor</h3>
        <ul className="mt-4 space-y-4">
          {STYLES.map((style) => {
            const info = styleInfo[style];
            const percent = Math.round((scores[style] / total) * 100);
            const isDominant = dominant.includes(style);

            return (
              <li key={style}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-800">
                    {info.label}
                    {isDominant && (
                      <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-800">
                        Dominan
                      </span>
                    )}
                  </span>
                  <span className="text-slate-600">
                    {scores[style]} dari {total} ({percent}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`Skor ${info.label}`}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={scores[style]}
                  className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${info.barClass}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 p-5">
        <h3 className="font-bold text-slate-900">Apa artinya?</h3>
        {isTie && (
          <p className="mt-2 text-slate-700">
            Skormu seimbang, jadi kamu punya kombinasi beberapa preferensi belajar.
          </p>
        )}
        <div className="mt-2 space-y-2 text-slate-700">
          {dominant.map((s) => (
            <p key={s}>
              <span className="font-semibold">{styleInfo[s].label}:</span>{" "}
              {styleInfo[s].description}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-bold text-slate-900">Tips belajar untukmu</h3>
        <ol className="mt-3 space-y-3">
          {tips.map((tip, index) => (
            <li key={tip} className="flex gap-3 text-slate-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-800">
                {index + 1}
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <span className="font-semibold">Catatan:</span> Gaya belajar adalah
        preferensi belajar, bukan ukuran kecerdasan atau diagnosis ilmiah yang
        pasti. Gunakan hasil ini sebagai bahan refleksi, dan tetap coba
        berbagai cara belajar.
      </p>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3 font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300"
        >
          Ulangi Kuis
        </button>
      </div>
    </Card>
  );
}