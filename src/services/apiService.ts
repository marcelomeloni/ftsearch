const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiService = {
  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${NEXT_PUBLIC_API_URL}${endpoint}`;


    const config: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },

      cache: options?.cache || "no-store",
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }


    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  },
};
