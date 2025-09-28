export type MinerMeshOptions = {
  baseUrl?: string; // Defaults to process.env.MINERMESH_URL or https://api.minermesh.com
  apiKey?: string; // Optional if auth via magic link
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
