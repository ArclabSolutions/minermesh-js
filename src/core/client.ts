// src/core/client.ts

import { AuthModule } from "@/modules/auth";
import { OrgsModule } from "@/modules/orgs";
import { HttpClient } from "./http";
import type { ApiClientOptions, TokenStorage } from "./types";

export class MinerMeshClient {
  private http: HttpClient;
  private storage?: TokenStorage;

  public auth: AuthModule;
  public orgs: OrgsModule;
  // ... other modules

  constructor(options: ApiClientOptions) {
    this.storage = options.storage;

    const initialToken = options.token ?? this.storage?.get() ?? null;

    this.http = new HttpClient(
      options.baseURL,
      initialToken,
      options.credentials
    );

    // Initialize modules
    this.auth = new AuthModule(this.http, this.setAuthToken.bind(this));
    this.orgs = new OrgsModule(this.http);
  }

  /**
   * Gets the authentication token currently in the http client.
   */
  public getAuthToken() {
    return this.http.getToken();
  }

  /**
   * Sets or updates the authentication token and saves it to storage.
   */
  public setAuthToken(token: string) {
    this.http.setToken(token);
    this.storage?.set(token);
  }

  /**
   * Clears the authentication token and removes it from storage.
   */
  public clearAuthToken() {
    this.http.setToken(null);
    this.storage?.clear();
  }
}
