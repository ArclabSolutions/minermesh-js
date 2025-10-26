import { HttpClient } from "./http";
import type { ApiResponse, OrgCreateParams } from "./types";

export class OrgsAPI {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  create(
    params: OrgCreateParams
  ): Promise<ApiResponse<{ id: string; name: string }>> {
    return this.http.request("/orgs", {
      method: "POST",
      body: JSON.stringify(params),
    });
  }
}
