import { HttpClient } from "../../core/http";
import { ApiResponse, AuthSignInParams, AuthVerifyParams } from "../../core/types";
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
