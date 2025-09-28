import type { ApiResponse } from "./types";

export class HttpClient {
  private baseUrl: string;
  private headers: Record<string, string> = {};
  private cookies: string = "";

  constructor(baseUrl: string, apiKey?: string) {
    this.baseUrl = baseUrl;
    if (apiKey) {
      this.headers["Authorization"] = `Bearer ${apiKey}`;
    }
    this.headers["Content-Type"] = "application/json";
  }

  setAuth(token: string) {
    this.headers["Authorization"] = `Bearer ${token}`;
  }

  async request<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        ...this.headers,
        ...options.headers,
      },
    });

    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      return { error: json.error || res.statusText };
    }
    return { data: json };
  }
}
