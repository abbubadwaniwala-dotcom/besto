import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="w-full rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
      {children}
    </section>
  );
}
