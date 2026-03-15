export function PromptResult() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_45px_rgba(168,85,247,0.08)] backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-fuchsia-300/80">
            Output
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Generated Prompt
          </h2>
        </div>

        <button
          type="button"
          className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/15"
        >
          Copy
        </button>
      </div>

      <div className="mt-5">
        <label htmlFor="generated-prompt" className="mb-3 block text-sm text-zinc-400">
          Generated Prompt
        </label>
        <textarea
          id="generated-prompt"
          className="min-h-72 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-sm leading-7 text-zinc-200 outline-none placeholder:text-zinc-500 focus:border-fuchsia-300/60"
          placeholder="Your generated prompt will appear here once the design-to-prompt engine is connected. For now, this is a visual placeholder for the frontend."
          defaultValue=""
        />
      </div>
    </section>
  );
}