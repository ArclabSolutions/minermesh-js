import { HttpClient } from "../../core/http";
import { ApiResponse, OrgCreateParams } from "../../core/types";

export class OrgsAPI {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  create(
    params: OrgCreateParams,
  ): Promise<ApiResponse<{ id: string; name: string }>> {
    return this.http.request("/orgs", {
      method: "POST",
      body: JSON.stringify(params),
    });
  }
}
