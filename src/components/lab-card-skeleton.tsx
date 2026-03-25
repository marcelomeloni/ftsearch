export function LabCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl border p-6 border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/10 backdrop-blur-sm">
      <div className="flex justify-between items-start mb-5 animate-pulse">
        <div className="h-7 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded-lg"></div>
        <div className="h-9 w-9 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
      </div>
      <div className="flex flex-col gap-2 animate-pulse">
        <div className="h-5 w-1/3 bg-zinc-200 dark:bg-zinc-800 rounded-md"></div>
        <div className="h-4 w-4/5 bg-zinc-200 dark:bg-zinc-800 rounded-md"></div>
      </div>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent"></div>
    </div>
  );
}
