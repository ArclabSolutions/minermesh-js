import { MinerMeshClient } from "./core/client";
import type { MinerMeshOptions } from "./core/types";

export function createClient(options?: MinerMeshOptions) {
  return new MinerMeshClient(options);
}

export * from "./core/types";
