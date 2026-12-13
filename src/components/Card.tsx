import { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <section className="animate-fade-in rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-indigo-100/60 sm:p-10">
      {children}
    </section>
  );
}