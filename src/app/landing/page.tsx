import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BelajarPas - Kenali Cara Belajar Terbaikmu",
  description:
    "Kuis gratis sekitar 2 menit untuk menemukan kecenderungan gaya belajarmu dan mendapat tips belajar yang lebih sesuai.",
};

const problems = [
  "Sudah belajar berjam-jam, tapi materi tidak menempel.",
  "Bingung metode mana yang cocok: membaca, mendengar, atau praktik?",
  "Meniru cara belajar teman, tapi hasilnya berbeda.",
];

const benefits = [
  {
    icon: "🎯",
    title: "Kenali kecenderungan belajarmu",
    text: "Lihat apakah kamu cenderung Visual, Auditori, atau Kinestetik, lengkap dengan distribusi skornya.",
  },
  {
    icon: "💡",
    title: "Dapat tips yang praktis",
    text: "Saran belajar singkat yang bisa langsung kamu coba hari ini.",
  },
  {
    icon: "⚡",
    title: "Cepat dan gratis",
    text: "Hanya 8 pertanyaan, sekitar 2 menit, tanpa login.",
  },
];

const steps = [
  { title: "Jawab 8 pertanyaan", text: "Pilih jawaban yang paling menggambarkan caramu belajar." },
  { title: "Isi nama dan email", text: "Satu langkah singkat sebelum hasil ditampilkan." },
  { title: "Lihat hasil dan tips", text: "Dapatkan kecenderungan belajarmu beserta tips yang sesuai." },
];

function CtaButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <Link
      href="/kuis"
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 ${className}`}
    >
      {label}
    </Link>
  );
}

export default function LandingPage() {
  return (
    <main className="bg-gradient-to-b from-blue-50 via-white to-violet-50 pb-24 text-slate-800 sm:pb-0">
      {/* 1. Hero */}
      <section className="mx-auto max-w-3xl px-5 pb-12 pt-14 text-center sm:pt-20">
        <span className="inline-block rounded-full bg-violet-100 px-4 py-1 text-sm font-semibold text-violet-800">
          BelajarPas
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-6xl">
          Kenali Cara Belajar{" "}
          <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            Terbaikmu!
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Temukan kecenderungan gaya belajarmu dan dapatkan tips belajar yang
          lebih sesuai.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaButton label="Mulai Kuis Gratis" className="w-full sm:w-auto" />
        </div>
        <p className="mt-3 text-sm text-slate-600">
          8 pertanyaan · sekitar 2 menit · tanpa login
        </p>
      </section>

      {/* 2. Masalah */}
      <section className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Pernah merasa begini?
        </h2>
        <ul className="mt-5 space-y-3">
          {problems.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Manfaat */}
      <section className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Yang kamu dapatkan
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-md shadow-indigo-100/60"
            >
              <div className="text-3xl" aria-hidden="true">
                {b.icon}
              </div>
              <h3 className="mt-3 font-bold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Cara kerja */}
      <section className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Cara kerjanya
        </h2>
        <ol className="mt-5 space-y-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-800">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-slate-900">{s.title}</h3>
                <p className="text-slate-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Penutup */}
      <section className="mx-auto max-w-3xl px-5 py-10 text-center">
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <span className="font-semibold">Catatan:</span> Gaya belajar adalah
          preferensi belajar, bukan ukuran kecerdasan atau diagnosis ilmiah.
          Anggap hasilnya sebagai bahan refleksi.
        </p>
        <h2 className="mt-10 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Siap mengenali cara belajarmu?
        </h2>
        <div className="mt-6 flex justify-center">
          <CtaButton label="Mulai Kuis Gratis" className="w-full sm:w-auto" />
        </div>
      </section>

      {/* Tombol tetap di bawah layar, hanya di HP */}
      <div className="fixed inset-x-0 bottom-0 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <CtaButton label="Mulai Kuis Gratis" className="w-full" />
      </div>
    </main>
  );
}