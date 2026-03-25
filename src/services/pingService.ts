import { apiService } from "./apiService";

export interface HealthResponse {
  status: string;
  timestamp?: string;
  [key: string]: any;
}

/**
 * Verifica o status e a saúde da API backend
 */
export async function checkBackendHealth(): Promise<HealthResponse> {
  return apiService.get<HealthResponse>("/health");
}
