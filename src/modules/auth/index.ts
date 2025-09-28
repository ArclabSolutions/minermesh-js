import { HttpClient } from "../../core/http";
import {
  ApiResponse,
  AuthSignInParams,
  AuthVerifyParams,
} from "../../core/types";

export class AuthAPI {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  signIn(params: AuthSignInParams): Promise<ApiResponse<{ message: string }>> {
    return this.http.request("/auth/signin", {
      method: "POST",
      body: JSON.stringify(params),
    });
  }

  async verify(
    params: AuthVerifyParams
  ): Promise<ApiResponse<{ token: string }>> {
    const res = await this.http.request<{ token: string }>("/auth/verify", {
      method: "POST",
      body: JSON.stringify(params),
    });
    if (res.data?.token) {
      this.http.setAuth(res.data.token); // persist token in client
    }
    return res;
  }
}
