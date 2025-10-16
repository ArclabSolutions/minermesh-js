import { MinerMeshClient } from "./core/client";
export function createClient(options) {
    return new MinerMeshClient(options);
}
export * from "./core/types";
