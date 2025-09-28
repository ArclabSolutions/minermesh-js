import { MinerMeshClient } from "./client";
export function createClient(options) {
    return new MinerMeshClient(options);
}
export * from "./types";
