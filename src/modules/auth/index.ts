import { HttpClient } from "@/core/http";
import * as T from "@/core/types";

export class AuthModule {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  login(payload: T.LoginPayload): Promise<T.ApiResponse<T.LoginResponse>> {
    return this.http.post("/auth/login", payload);
  }

  register(
    payload: T.RegisterPayload
  ): Promise<T.ApiResponse<T.RegisterResponse>> {
    return this.http.post("/auth/register", payload);
  }

  sendMagicLink(
    payload: T.SendMagicLinkPayload
  ): Promise<T.ApiResponse<T.SendMagicLinkResponse>> {
    return this.http.post("/auth/login/send", payload);
  }

  verifyMagicLink(
    payload: T.VerifyMagicLinkPayload
  ): Promise<T.ApiResponse<T.VerifyMagicLinkResponse>> {
    return this.http.post("/auth/login/verify", payload);
  }
}
