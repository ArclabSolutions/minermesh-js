export type MinerMeshOptions = {
    baseUrl?: string;
    apiKey?: string;
};
export type AuthSignInParams = {
    email: string;
    redirectTo?: string;
};
export type AuthVerifyParams = {
    code: string;
};
export type OrgCreateParams = {
    name: string;
};
export type ApiResponse<T> = {
    data?: T;
    error?: string;
};
