import { AuthAPI } from "./auth";
import { OrgsAPI } from "./orgs";
import type { MinerMeshOptions } from "./types";
export declare class MinerMeshClient {
    auth: AuthAPI;
    orgs: OrgsAPI;
    private http;
    constructor(options?: MinerMeshOptions);
}
