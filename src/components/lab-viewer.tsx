"use client";

import { useState, useEffect, useCallback } from "react";
import { Lab } from "@/types/lab";
import { getSalasLivres } from "@/services/salasService";
import { checkBackendHealth } from "@/services/pingService";
import { LabCard } from "./lab-card";
import { LabCardSkeleton } from "./lab-card-skeleton";
import { Search, Loader2, Clock, CheckCircle2, AlertCircle, X } from "lucide-react";
export function LabViewer() {
  const [labs, setLabs] = useState<Lab[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);


  useEffect(() => {
    checkBackendHealth().catch(() => console.debug("Ping de aquecimento do backend disparado."));
  }, []);

  const showToast = useCallback((message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const handleSearch = async (isManualRefresh: boolean | any = false) => {
    setIsLoading(true);
    setToast(null);
    try {
      const data = await getSalasLivres();
      setLabs(data || []);
      setHasSearched(true);
      if (isManualRefresh) {
        showToast("Dados atualizados com sucesso!", "success");
      }
    } catch (error) {
      console.error("Falha ao buscar dados", error);
      showToast("Não foi possível acessar os servidores da FT no momento.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const freeLabs = labs.filter((lab) => lab.isFree);
  const busyLabs = labs.filter((lab) => !lab.isFree);

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto pt-4">
      {!hasSearched && !isLoading ? (
        <button
          onClick={() => handleSearch(false)}
          disabled={isLoading}
          className="group relative flex items-center justify-center gap-3 w-full sm:w-auto overflow-hidden rounded-2xl bg-zinc-900 dark:bg-white px-8 py-4 font-semibold text-white dark:text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:focus-visible:ring-white disabled:pointer-events-none disabled:opacity-50 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-zinc-100 dark:to-zinc-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 flex items-center gap-2">
            <Search size={20} className="transition-transform duration-300 group-hover:-rotate-12" />
            Ver quais LPs estão livres
          </span>
        </button>
      ) : isLoading ? (
        <div className="w-full animate-in fade-in zoom-in-95 duration-500">
          <div className="space-y-6">
            <div className="h-7 w-48 bg-zinc-200/80 dark:bg-zinc-800/80 rounded-lg animate-pulse ml-2"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <LabCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
          {freeLabs.length > 0 ? (
            <div className="space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2 pl-2 border-l-4 border-green-500">
                Laboratórios Livres
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {freeLabs.map((lab) => (
                  <LabCard key={lab.id} lab={lab} />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/20 dark:to-amber-900/10 border border-amber-200/50 dark:border-amber-900/50 rounded-3xl text-center backdrop-blur-sm shadow-sm">
                <div className="bg-amber-100 dark:bg-amber-900/50 p-3 rounded-full mb-4">
                  <Clock className="text-amber-600 dark:text-amber-400" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-300 mb-2">
                  Todos Ocupados
                </h3>
                <p className="text-sm text-amber-800/80 dark:text-amber-400/80 max-w-[280px]">
                  Nenhum laboratório livre no momento. Veja os horários de liberação abaixo:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {busyLabs.map((lab) => (
                  <LabCard key={lab.id} lab={lab} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 flex justify-center pb-4">
            <button
              onClick={() => handleSearch(true)}
              disabled={isLoading}
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all duration-300 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
            >
              <Search size={16} className="transition-transform duration-300 group-hover:scale-110" />
              Atualizar dados
            </button>
          </div>
        </div>
      )}


      <div aria-live="polite" className="sr-only">
        {isLoading
          ? "Buscando dados de laboratórios..."
          : hasSearched
            ? `${freeLabs.length} laboratórios livres encontrados no momento.`
            : ""}
      </div>


      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border ${toast.type === "success"
            ? "bg-green-50 dark:bg-green-950/80 border-green-200 dark:border-green-900 text-green-800 dark:text-green-300"
            : "bg-red-50 dark:bg-red-950/80 border-red-200 dark:border-red-900 text-red-800 dark:text-red-300"
            }`}>
            {toast.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-medium">{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-2 hover:opacity-70 transition-opacity">
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}