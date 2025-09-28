import { MinerMeshClient } from "./client";
import type { MinerMeshOptions } from "./types";

export function createClient(options?: MinerMeshOptions) {
  return new MinerMeshClient(options);
}

export * from "./types";
