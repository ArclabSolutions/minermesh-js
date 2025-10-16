import { HttpClient } from "../../core/http";
import { ApiResponse, OrgCreateParams } from "../../core/types";
export declare class OrgsAPI {
    private http;
    constructor(http: HttpClient);
    create(params: OrgCreateParams): Promise<ApiResponse<{
        id: string;
        name: string;
    }>>;
}
