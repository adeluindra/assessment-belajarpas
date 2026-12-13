import { FormEvent, useState } from "react";
import { validateEmail, validateName } from "@/lib/validation";
import { UserInfo } from "@/types/quiz";
import Card from "./Card";

interface UserFormProps {
  onSubmit: (info: UserInfo) => void;
  onBack: () => void;
}

const inputBase =
  "mt-2 w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 disabled:bg-slate-100";

export default function UserForm({ onSubmit, onBack }: UserFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const showNameError = touched.name && nameError !== "";
  const showEmailError = touched.email && emailError !== "";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setTouched({ name: true, email: true });
    if (nameError || emailError) return;

    // Simulasi proses singkat. Data tidak dikirim ke server mana pun.
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({ name: name.trim(), email: email.trim() });
    }, 700);
  };

  return (
    <Card>
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        Satu langkah lagi!
      </h2>
      <p className="mt-2 text-slate-600">
        Isi nama dan email kamu untuk melihat hasil kuis.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="font-semibold text-slate-800">
            Nama lengkap
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Yoman Pratama"
            value={name}
            disabled={isSubmitting}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            aria-invalid={showNameError}
            aria-describedby={showNameError ? "name-error" : undefined}
            className={`${inputBase} ${
              showNameError
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-violet-500 focus:ring-violet-200"
            }`}
          />
          {showNameError && (
            <p id="name-error" role="alert" className="mt-2 text-sm font-medium text-red-700">
              {nameError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="font-semibold text-slate-800">
            Alamat email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            disabled={isSubmitting}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            aria-invalid={showEmailError}
            aria-describedby={showEmailError ? "email-error" : undefined}
            className={`${inputBase} ${
              showEmailError
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-violet-500 focus:ring-violet-200"
            }`}
          />
          {showEmailError && (
            <p id="email-error" role="alert" className="mt-2 text-sm font-medium text-red-700">
              {emailError}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="rounded-xl border-2 border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Kembali
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isSubmitting ? "Memproses..." : "Lihat Hasil"}
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        Data hanya dipakai di browser kamu dan tidak dikirim ke server mana pun.
      </p>
    </Card>
  );
}