import { HttpClient } from "./http";
import type { ApiResponse, OrgCreateParams } from "./types";
export declare class OrgsAPI {
    private http;
    constructor(http: HttpClient);
    create(params: OrgCreateParams): Promise<ApiResponse<{
        id: string;
        name: string;
    }>>;
}
