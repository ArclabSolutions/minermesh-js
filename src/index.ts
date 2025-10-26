// src/index.ts

import { MinerMeshClient } from "./core/client";
import type { ApiClientOptions } from "./core/types";

// Export the main client
export { MinerMeshClient } from "./core/client";

// Export all types so users can use them
export * from "./core/types";

export function createClient(options?: ApiClientOptions) {
  return new MinerMeshClient(
    options ?? {
      baseURL: process.env.MINERMESH_URL || "https://api.minermesh.com",
    }
  );
}

export * from "./core/types";
