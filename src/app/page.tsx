import { ThemeToggle } from "@/components/theme-toggle";
import { LabViewer } from "@/components/lab-viewer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col max-w-4xl mx-auto p-6 md:p-12 selection:bg-zinc-200 dark:selection:bg-zinc-800">
      <header className="flex justify-between items-start mb-16 w-full animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="space-y-1.5">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-zinc-100 dark:to-zinc-500">
            FT Search
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">
            Consulta de disponibilidade
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="flex-1 flex flex-col items-center justify-center w-full">
        <LabViewer />
      </section>

      <footer className="mt-24 w-full flex flex-col items-center justify-center text-center space-y-6 pb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
        <div className="h-px w-full max-w-xs bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent mb-2" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-medium">Desenvolvido por Marcelo</span>
          <div className="hidden sm:block h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"></div>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/marcelomeloni_"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-110"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              <span>@marcelomeloni_</span>
            </a>
            <a
              href="https://github.com/marcelomeloni"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:scale-110"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.4-1.54 6.4-6.9a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.15-3.8s-1.18-.38-3.9 1.4a13.4 13.4 0 0 0-7 0c-2.72-1.78-3.9-1.4-3.9-1.4a5.4 5.4 0 0 0-.15 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5.36 3.28 6.56 6.4 6.9a4.8 4.8 0 0 0-1 2.98V22" /><path d="M9 20c-5 1.5-5-2.5-7-3" /></svg>
              <span>marcelomeloni</span>
            </a>
          </div>
        </div>

        <div className="bg-zinc-100/50 dark:bg-zinc-900/50 px-4 py-3 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 max-w-sm w-full mx-auto backdrop-blur-sm">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Dados obtidos do site oficial da{" "}
            <a
              href="https://sistemas.ft.unicamp.br/salas"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100 underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2 transition-colors"
            >
              FT Unicamp
            </a>
            . Em caso de inconsistências, por favor entre em contato com a instituição.
          </p>
        </div>
      </footer>
    </main>
  );
}