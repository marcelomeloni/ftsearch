import { Lab } from '@/types/lab';
import { CheckCircle2, Clock } from 'lucide-react';

interface LabCardProps {
  lab: Lab;
}

export function LabCard({ lab }: LabCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${lab.isFree
          ? 'bg-gradient-to-br from-green-50/80 to-emerald-50/50 border-green-200/60 dark:from-green-950/20 dark:to-emerald-950/10 dark:border-green-900/40 hover:border-green-300/60 dark:hover:border-green-800/60 shadow-green-900/5'
          : 'bg-gradient-to-br from-zinc-50/80 to-white/50 border-zinc-200/60 dark:from-zinc-900/40 dark:to-zinc-900/20 dark:border-zinc-800/60 opacity-85 hover:opacity-100 hover:border-zinc-300/60 dark:hover:border-zinc-700/60 shadow-zinc-900/5'
        } backdrop-blur-sm`}
    >
      <div className="flex justify-between items-start mb-5 relative z-10">
        <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {lab.name}
        </h3>
        <div className={`p-2 rounded-full transition-colors duration-300 ${lab.isFree
            ? 'bg-green-100/50 text-green-600 dark:bg-green-900/30 dark:text-green-400 group-hover:bg-green-200/50 dark:group-hover:bg-green-900/50'
            : 'bg-zinc-100/80 text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400 group-hover:bg-zinc-200/80 dark:group-hover:bg-zinc-800/80'
          }`}>
          {lab.isFree ? (
            <CheckCircle2 size={20} className="stroke-[2.5]" />
          ) : (
            <Clock size={20} className="stroke-[2.5]" />
          )}
        </div>
      </div>

      <div className="text-sm font-medium relative z-10">
        {lab.isFree ? (
          <div className="flex flex-col gap-1">
            <span className="text-green-700 dark:text-green-400 font-semibold flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
              </span>
              Livre agora
            </span>
            <span className="text-green-600/80 dark:text-green-500/80 text-xs">
              {lab.statusMessage}
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-zinc-600 dark:text-zinc-400 font-semibold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600"></span>
              Ocupado
            </span>
            <span className="text-zinc-500 dark:text-zinc-500/90 text-xs">
              {lab.statusMessage}
            </span>
          </div>
        )}
      </div>


      {lab.isFree && (
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-green-400/10 dark:bg-green-500/5 rounded-full blur-2xl transition-all duration-500 group-hover:w-40 group-hover:h-40 group-hover:bg-green-400/20 dark:group-hover:bg-green-500/10 pointer-events-none" />
      )}
    </div>
  );
}