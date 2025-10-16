import { AuthAPI } from "../modules/auth";
import { OrgsAPI } from "../modules/orgs";
import { MinerMeshOptions } from "./types";
export declare class MinerMeshClient {
    auth: AuthAPI;
    orgs: OrgsAPI;
    private http;
    constructor(options?: MinerMeshOptions);
}
