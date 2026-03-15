import { Navbar } from "@/components/Navbar";
import { PromptResult } from "@/components/PromptResult";
import { UploadArea } from "@/components/UploadArea";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute right-10 top-40 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute bottom-20 left-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <section className="mx-auto flex w-full max-w-6xl flex-col px-6 pb-10 pt-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-fuchsia-200">
              AI prompt generation for designers
            </span>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Turn any design into the perfect AI prompt
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              Upload a screen, mockup, or polished interface and transform its
              visual direction into a structured prompt for your AI workflow.
              This version focuses on a clean frontend experience only.
            </p>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 pb-20 lg:px-8 xl:grid-cols-[1.2fr_0.8fr]">
          <UploadArea />
          <PromptResult />
        </section>
      </main>
    </div>
  );
}
