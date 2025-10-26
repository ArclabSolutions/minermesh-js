import type { ApiResponse } from "./types";

/**
 * A wrapper around the fetch API to handle common tasks for the MinerMesh API.
 * It returns a discriminated union (ApiResponse) instead of throwing errors.
 */
export class HttpClient {
  private baseURL: string;
  private token: string | null = null;
  private credentials?: "include" | "omit" | "same-origin";

  constructor(
    baseURL: string,
    token: string | null,
    credentials?: "include" | "omit" | "same-origin"
  ) {
    this.baseURL = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
    this.credentials = credentials;
    if (token) {
      this.setToken(token);
    }
  }

  public getToken() {
    return this.token;
  }

  public setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    path: string,
    body?: unknown
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${path}`;
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: "",
    };

    // Only add the Authorization header if a token is present.
    // If using httpOnly cookies, this.token will be null
    // and the browser will handle auth automatically.
    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const options: RequestInit = {
      method,
      headers,
      credentials: this.credentials ?? "omit", // Pass credentials option to fetch
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      return data as ApiResponse<T>;
    } catch (e) {
      // ... (error handling remains the same)
      const message =
        e instanceof Error ? e.message : "An unknown network error occurred.";
      return {
        success: false,
        error: {
          status_code: 0, // Using 0 for non-HTTP errors
          message,
        },
      };
    }
  }

  public get<T>(path: string): Promise<ApiResponse<T>> {
    return this.request<T>("GET", path);
  }

  public post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
    return this.request<T>("POST", path, body);
  }

  public patch<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
    return this.request<T>("PATCH", path, body);
  }

  public delete<T>(path: string, body?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>("DELETE", path, body);
  }
}
