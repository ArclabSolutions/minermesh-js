// src/modules/auth.ts

import { HttpClient } from "@/core/http";
import * as T from "@/core/types";

// Define the type for the callback function
type TokenSetter = (token: string) => void;

export class AuthModule {
  private http: HttpClient;
  private setToken: TokenSetter;

  constructor(http: HttpClient, setTokenCallback: TokenSetter) {
    this.http = http;
    this.setToken = setTokenCallback;
  }

  async login(
    payload: T.LoginPayload,
  ): Promise<T.ApiResponse<T.LoginResponse>> {
    const response = await this.http.post<T.LoginResponse>(
      "/auth/login",
      payload,
    );

    // On success, auto-store the token
    if (response.success) {
      this.setToken(response.data.access_token);
    }

    return response;
  }

  register(
    payload: T.RegisterPayload,
  ): Promise<T.ApiResponse<T.RegisterResponse>> {
    // Register doesn't return a token, so no change here
    return this.http.post("/auth/register", payload);
  }

  sendMagicLink(
    payload: T.SendMagicLinkPayload,
  ): Promise<T.ApiResponse<T.SendMagicLinkResponse>> {
    // Send magic link doesn't return a token
    return this.http.post("/auth/login/send", payload);
  }

  async verifyMagicLink(
    payload: T.VerifyMagicLinkPayload,
  ): Promise<T.ApiResponse<T.VerifyMagicLinkResponse>> {
    const response = await this.http.post<T.VerifyMagicLinkResponse>(
      "/auth/login/verify",
      payload,
    );

    // On success, auto-store the token
    if (response.success) {
      this.setToken(response.data.access_token);
    }

    return response;
  }
}
