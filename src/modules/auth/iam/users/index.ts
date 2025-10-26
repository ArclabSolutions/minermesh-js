import { HttpClient } from "@/core/http";
import * as T from "@/core/types";
export class UsersModule {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  get(payload: T.GetUserPayload): Promise<T.ApiResponse<T.GetUserResponse>> {
    return this.http.get(`/users/${payload.user_id ?? ""}`);
  }
}
