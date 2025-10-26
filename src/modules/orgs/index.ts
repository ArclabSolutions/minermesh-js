import { HttpClient } from "@/core/http";
import * as T from "@/core/types";
import { UsersModule } from "@/modules/auth/iam/users";
import { MinersModule } from "./miners";
import { NodesModule } from "./nodes";

export class OrgsModule {
  private http: HttpClient;
  public users: UsersModule;
  public nodes: NodesModule;
  public miners: MinersModule;

  constructor(http: HttpClient) {
    this.http = http;
    this.users = new UsersModule(this.http);
    this.nodes = new NodesModule(this.http);
    this.miners = new MinersModule(this.http);
  }

  create(payload: T.CreateCompanyPayload): Promise<T.ApiResponse<T.Company>> {
    return this.http.post("/api/v1/company", payload);
  }

  get(companyId: string): Promise<T.ApiResponse<T.GetCompanyResponse>> {
    return this.http.get(`/api/v1/company/${companyId}`);
  }

  update(
    companyId: string,
    payload: T.UpdateCompanyPayload
  ): Promise<T.ApiResponse<T.Company>> {
    return this.http.patch(`/api/v1/company/${companyId}`, payload);
  }

  delete(companyId: string): Promise<T.ApiResponse<string>> {
    return this.http.delete(`/api/v1/company/${companyId}`);
  }
}
