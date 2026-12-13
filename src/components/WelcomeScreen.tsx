import Card from "./Card";

interface WelcomeScreenProps {
  onStart: () => void;
}

const highlights = ["8 pertanyaan", "Sekitar 2 menit", "Tanpa login"];

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <Card>
      <div className="text-center">
        <span className="inline-block rounded-full bg-violet-100 px-4 py-1 text-sm font-semibold text-violet-800">
          BelajarPas
        </span>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
          Kenali Cara Belajar{" "}
          <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            Terbaikmu!
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base text-slate-600 sm:text-lg">
          Temukan kecenderungan gaya belajarmu dan dapatkan tips belajar yang
          lebih sesuai.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
            >
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onStart}
          className="mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300"
        >
          Mulai Kuis
        </button>
      </div>
    </Card>
  );
}