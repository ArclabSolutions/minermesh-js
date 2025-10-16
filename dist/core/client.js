import { AuthAPI } from "../modules/auth";
import { OrgsAPI } from "../modules/orgs";
import { HttpClient } from "./http";
export class MinerMeshClient {
    auth;
    orgs;
    http;
    constructor(options = {}) {
        const baseUrl = options.baseUrl ||
            process.env.MINERMESH_URL ||
            "https://api.minermesh.com";
        const apiKey = options.apiKey || process.env.MINERMESH_API_KEY;
        this.http = new HttpClient(baseUrl, apiKey);
        this.auth = new AuthAPI(this.http);
        this.orgs = new OrgsAPI(this.http);
    }
}
