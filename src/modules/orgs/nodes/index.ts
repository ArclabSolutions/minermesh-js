import { HttpClient } from "@/core/http";
import * as T from "@/core/types";

export class NodesModule {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  list(): Promise<T.ApiResponse<T.ListNodesResponse>> {
    return this.http.get("/api/v1/nodes");
  }

  register(
    payload: T.RegisterNodePayload,
  ): Promise<T.ApiResponse<T.RegisterNodeResponse>> {
    return this.http.post("/api/v1/nodes", payload);
  }

  whoAmI(): Promise<T.ApiResponse<T.WhoAmIResponse>> {
    return this.http.post("/api/v1/nodes/who-am-i", {});
  }

  find(nodeId: string): Promise<T.ApiResponse<T.FindApiKeyResponse>> {
    return this.http.post(`/api/v1/nodes/${nodeId}/find`, {});
  }

  findUnregistered(
    nodeId: string,
  ): Promise<T.ApiResponse<T.FindUnregisteredApiKeyResponse>> {
    return this.http.get(`/api/v1/nodes/${nodeId}/unregistered-miners`);
  }

  regenerateApiKey(
    nodeId: string,
  ): Promise<T.ApiResponse<T.RegenerateApiKeyResponse>> {
    return this.http.post(`/api/v1/nodes/${nodeId}/regenerate-api-key`, {});
  }

  /// For dev purposes
  // registerApiKey(
  //   {ip, port, token}:{
  //     ip: string;
  //     port: number;
  //     token: string
  //   }
  // ): Promise<T.ApiResponse<T.RegenerateApiKeyResponse>> {
  //   // return this.http.post(`/api/v1/nodes/${nodeId}/regenerate-api-key`, {});
  //   return fetch(`http://${ip}:${port}/register-api-key`, {});
  // }
}
