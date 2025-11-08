import { CekuLogo } from "@/components/CekuLogo";

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,240,255,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(30,90,255,0.15),_transparent_60%)]" />

      <div className="relative flex max-w-4xl flex-col items-center gap-10 px-6 text-center">
        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.35em] text-white/70">
          Ceku Brandmark
        </span>

        <CekuLogo className="h-auto w-[min(320px,80vw)] drop-shadow-[0_45px_55px_rgba(14,240,255,0.22)]" />

        <div className="space-y-4">
          <h1 className="text-4xl font-bold sm:text-5xl">Ceku</h1>
          <p className="text-lg text-white/70 sm:text-xl">
            A luminous glyph blending clarity, motion, and trust. Crafted around
            a watchful core, the Ceku emblem captures the balance between human
            warmth and cutting-edge intelligence.
          </p>
        </div>
      </div>
    </main>
  );
}
