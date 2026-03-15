import { links } from "@/data";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="#home"
          className="text-sm font-semibold tracking-[0.24em] text-white sm:text-base"
        >
          DesignToPrompt
        </a>

        <nav className="flex items-center gap-5 text-sm text-zinc-300">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}