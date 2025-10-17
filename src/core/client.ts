import { AuthModule } from "@/modules/auth";
import { OrgsModule } from "@/modules/orgs";
import { HttpClient } from "./http";
import { ApiClientOptions } from "./types";

export class MinerMeshClient {
  private http: HttpClient;

  public auth: AuthModule;
  public orgs: OrgsModule;

  constructor(options: ApiClientOptions) {
    this.http = new HttpClient(options.baseURL, options.token);

    // Initialize modules
    this.auth = new AuthModule(this.http);
    this.orgs = new OrgsModule(this.http);
  }

  /**
   * Sets or updates the authentication token for all subsequent requests.
   * Useful after logging in to store the session token.
   * @param token - The JWT, PAT, or API key.
   */
  public setAuthToken(token: string) {
    this.http.setToken(token);
  }

  /**
   * Clears the authentication token.
   */
  public clearAuthToken() {
    this.http.setToken(null);
  }
}
