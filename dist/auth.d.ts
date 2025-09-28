import { HttpClient } from "./http";
import type { ApiResponse, AuthSignInParams, AuthVerifyParams } from "./types";
export declare class AuthAPI {
    private http;
    constructor(http: HttpClient);
    signIn(params: AuthSignInParams): Promise<ApiResponse<{
        message: string;
    }>>;
    verify(params: AuthVerifyParams): Promise<ApiResponse<{
        token: string;
    }>>;
}
