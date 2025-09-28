import type { ApiResponse } from "./types";
export declare class HttpClient {
    private baseUrl;
    private headers;
    private cookies;
    constructor(baseUrl: string, apiKey?: string);
    setAuth(token: string): void;
    request<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>>;
}
