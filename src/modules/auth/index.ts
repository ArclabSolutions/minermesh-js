import { HttpClient } from "../../core/http";
import {
  ApiResponse,
  AuthSignInParams,
  AuthVerifyParams,
} from "../../core/types";

/**
 * AuthAPI provides authentication methods for MinerMesh.
 * Use this class to sign in users and verify authentication codes.
 */
export class AuthAPI {
  private http: HttpClient;

  /**
   * Creates an instance of AuthAPI.
   * @param http - An instance of HttpClient for making API requests.
   */
  constructor(http: HttpClient) {
    this.http = http;
  }

  /**
   * Initiates the sign-in process for a user.
   * Sends a magic link to the provided email address.
   * @param params - The sign-in parameters, including email and optional redirect URL.
   * @returns A promise resolving to an ApiResponse containing a message.
   *
   * Example:
   * ```
   * await authApi.signIn({ email: "user@example.com", redirectTo: "/verify" });
   * ```
   */
  signIn(
    params: AuthSignInParams
  ): Promise<ApiResponse<{ email: string; token: string }>> {
    return this.http.request("/auth/send-login-link", {
      method: "POST",
      body: JSON.stringify(params),
    });
  }

  /**
   * Verifies the authentication code sent to the user's email.
   * If successful, persists the received token in the HttpClient for future requests.
   * @param params - The verification parameters, including the code.
   * @returns A promise resolving to an ApiResponse containing the token.
   *
   * Example:
   * ```
   * const res = await authApi.verify({ code: "token_hash" });
   * if (res.data?.token) {
   *   // Authenticated
   * }
   * ```
   */
  async verify(params: AuthVerifyParams): Promise<
    ApiResponse<{
      access_token: string;
      refresh_token: string;
      user: {
        id: string;
        email: string;
        username: string;
      };
    }>
  > {
    return this.http.request<{
      access_token: string;
      refresh_token: string;
      user: {
        id: string;
        email: string;
        username: string;
      };
    }>(`/auth/verify-login-token?it=${params.code}`, {
      method: "POST",
    });
  }
}
