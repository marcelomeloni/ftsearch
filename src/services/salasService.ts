import { apiService } from "./apiService";
import { Lab } from "@/types/lab";

/**
 * Busca o status das salas de laboratório na API do backend
 * @param horario Opcional. Passar o horário específico "HH:MM"
 */
export async function getSalasLivres(horario?: string): Promise<Lab[]> {
  const query = horario ? `?time=${encodeURIComponent(horario)}` : "";
  return apiService.get<Lab[]>(`/sala${query}`);
}
