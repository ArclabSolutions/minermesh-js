// ====== Generic API Structures ======

/** Generic structure for a successful API response. */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

/** Generic structure for a failed API response. */
export interface ApiErrorResponse {
  success: false;
  error: {
    status_code: number;
    message: string;
  };
}

/** The discriminated union for all API method return types. */
export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * An interface for a synchronous token storage mechanism.
 * You can implement this using localStorage, sessionStorage, or in-memory storage.
 */
export interface TokenStorage {
  get: () => string | null;
  set: (token: string) => void;
  clear: () => void;
}

/** The main client configuration options. */
export interface ApiClientOptions {
  baseURL: string;
  /**
   * An initial token to use. Overrides any token found in storage.
   */
  token?: string;
  /**
   * Optional storage provider for automatically persisting and
   * retrieving the auth token.
   */
  storage?: TokenStorage;
  /**
   * Controls if credentials (like cookies) are sent with requests.
   * Set to 'include' if your API uses httpOnly cookies for auth.
   */
  credentials?: "include" | "omit" | "same-origin";
}

// ====== Entity Types ======

export interface User {
  id: string; // uuid
  email: string;
  username: string;
}

export interface Node {
  id: string; // uuid
  user_id: string; // uuid
  name: string;
  ip: string;
  port: number;
  ip_range: string;
  api_key_hash: string;
  created_at: string; // timestamp
  updated_at: string; // timestamp
}

export interface NodeWithConfig
  extends Omit<Node, "api_key_hash" | "created_at" | "updated_at"> {
  node_config: {
    id: string; // uuid
    node_id: string; // uuid
    config_data: object;
  };
}

export interface Miner {
  id: string; // uuid
  node_id: string; // uuid
  ip: string;
  first_seen: string; // timestamp
  last_seen: string; // timestamp
  created_at: string; // timestamp
  updated_at: string; // timestamp
}

export interface MinerScanSummary {
  id: string; // uuid
  miner_id: string; // uuid
  node_id: string; // uuid
  ip: string;
  status: string;
  hashrate: number;
  temperature: number;
  accepted_shares: number;
  rejected_shares: number;
  hardware_errors: number;
  last_scan_timestamp: string; // timestamp
  created_at: string; // timestamp
}

export interface HashrateDataPoint {
  timestamp: string; // timestamp
  hashrate: number;
}

export interface HashrateHistory {
  miner_id: string; // uuid
  ip: string;
  duration: string;
  current_hashrate: number;
  avg_hashrate: number;
  max_hashrate: number;
  min_hashrate: number;
  avg_temperature: number;
  data_points: HashrateDataPoint[];
}

export interface NodeScanResult {
  last_scan_time: string; // timestamp
  collective_stats: {
    total_miners: number;
    active_miners: number;
    total_hashrate: number;
    total_accepted_shares: number;
    total_rejected_shares: number;
    total_hardware_errors: number;
  };
  state_breakdown: {
    online: number;
    offline: number;
    unknown: number;
  };
  miner_states: {
    miner_id: string; // uuid
    ip: string;
    state: string;
    hashrate: number;
    last_summary_time: string; // timestamp
    last_discovery_time: string; // timestamp
    summary: {
      temperature: number;
      accepted_shares: number;
      rejected_shares: number;
      hardware_errors: number;
    };
  }[];
}

export interface Group {
  id: string; // uuid
  name: string;
  description: string | null;
  company_id: string; // uuid
  created_by_user_id: string; // uuid
  created_at: string; // timestamp
  updated_at: string; // timestamp
}

export interface GroupMember {
  user_id: string; // uuid
  username: string;
  email: string;
  created_at: string; // timestamp
}

export interface Permission {
  permission: string;
  created_at: string; // timestamp
}

export interface Role {
  id: string; // uuid
  name: string;
  description: string | null;
  company_id: string; // uuid
  created_by_user_id: string; // uuid
  created_at: string; // timestamp
  updated_at: string; // timestamp
}

export interface RoleAssignee {
  user_id: string; // uuid
  username: string;
  email: string;
  created_at: string; // timestamp
}

export interface Company {
  id: string; // uuid
  name: string;
  description: string | null;
  created_at: string; // timestamp
  updated_at: string; // timestamp
}

export interface PersonalAccessToken {
  id: string; // uuid
  name: string;
  description: string | null;
  user_id: string; // uuid
  company_id: string; // uuid
  is_revoked: boolean;
  revoked_at: string | null; // timestamp
  last_used_at: string | null; // timestamp
  expires_at: string; // timestamp
  created_at: string; // timestamp
}

export interface RateLimitQuota {
  client_id: string;
  max_requests: number;
  timeframe_sec: number;
}

export interface CommandResult {
  message: string;
  result: object;
  timestamp: string; // timestamp
  details: object;
}

export interface LogsCommandResult extends Omit<CommandResult, "result"> {
  result: {
    logs: string;
  };
}

// ====== Payload & Response Types by Module ======

// --- Auth ---
export type LoginPayload = { email: string; password: string };
export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  user: User;
};

export type RegisterPayload = {
  email: string;
  username: string;
  password: string;
};
export type RegisterResponse = { user_id: string };

export type SendMagicLinkPayload = { email: string };
export type SendMagicLinkResponse = { message: string };

export type VerifyMagicLinkPayload = { token: string };
export type VerifyMagicLinkResponse = LoginResponse;

// --- Nodes ---
export type ListNodesResponse = { nodes: Node[] };

export type RegisterNodePayload = {
  name: string;
  ip: string;
  port: number;
  ip_range: string;
};
export type RegisterNodeResponse = {
  message: string;
  node_id: string;
  api_key: string;
  node: Omit<Node, "user_id" | "api_key_hash" | "created_at" | "updated_at">;
};

export type WhoAmIResponse = NodeWithConfig;

export type FindApiKeyResponse = {};

export type FindUnregisteredApiKeyResponse = {};

export type RegenerateApiKeyResponse = { message: string; api_key: string };

// --- Miners ---
export type GetMinerResponse = { miner: Miner };
export type GetLatestMinerScanResponse = { latest_summary: MinerScanSummary };
export type GetMinerHashrateResponse = HashrateHistory;
export type GetLatestNodeScanResponse = { scan_result: NodeScanResult };

// --- Groups ---
export type CreateGroupPayload = {
  name: string;
  description?: string;
  permissions?: string[];
};
export type ListGroupsResponse = { groups: Group[] };
export type UpdateGroupPayload = Partial<
  Omit<CreateGroupPayload, "permissions">
>;
export type AddGroupMemberPayload = { user_id: string };
export type ListGroupMembersResponse = { members: GroupMember[] };
export type ModifyGroupPermissionsPayload = { permissions: string[] };
export type ListGroupPermissionsResponse = { permissions: Permission[] };

// --- Roles ---
export type CreateRolePayload = {
  name: string;
  description?: string;
  permissions?: string[];
};
export type ListRolesResponse = { roles: Role[] };
export type UpdateRolePayload = Partial<Omit<CreateRolePayload, "permissions">>;
export type AssignRolePayload = { user_id: string };
export type ListRoleAssigneesResponse = { assignees: RoleAssignee[] };
export type ModifyRolePermissionsPayload = { permissions: string[] };
export type ListRolePermissionsResponse = { permissions: Permission[] };

// --- User ---
export type GetMyPermissionsResponse = { permissions: string[] };
export type GetUserPayload = { user_id: string | null };
export type GetUserResponse = {
  user: User;
};

// --- Company ---
export type CreateCompanyPayload = { name: string; description?: string };
export type GetCompanyResponse = { company: Company };
export type UpdateCompanyPayload = Partial<CreateCompanyPayload>;

// --- Personal Access Tokens (PAT) ---
export type CreatePatPayload = {
  name: string;
  description?: string;
  permissions: string[];
};
export type CreatePatResponse = { token: string; expiresAt: string };
export type RevokePatPayload = { pat_id: string };

// --- Rate Limit ---
export type UpdateRateLimitPayload = {
  client_id: string;
  max_requests: number;
  timeframe_sec: number;
};

// --- Commands ---
export type CommandPayload = {
  node_id: string;
  miner_ids: string[];
  api_key: string;
};
export type LogsCommandPayload = {
  node_id: string;
  miner_ids: [string];
  api_key: string;
};
