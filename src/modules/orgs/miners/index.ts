import { HttpClient } from "@/core/http";
import * as T from "@/core/types";

export class MinersModule {
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  /**
   * Gets details for a specific miner.
   * @param minerId - The UUID of the miner.
   */
  get(minerId: string): Promise<T.ApiResponse<T.GetMinerResponse>> {
    return this.http.get<T.GetMinerResponse>(`/api/v1/miners/${minerId}`);
  }

  /**
   * Gets the latest scan data for a specific miner.
   * @param minerId - The UUID of the miner.
   */
  getLatestScan(
    minerId: string,
  ): Promise<T.ApiResponse<T.GetLatestMinerScanResponse>> {
    return this.http.get<T.GetLatestMinerScanResponse>(
      `/api/v1/miners/${minerId}/latest-scan`,
    );
  }

  /**
   * Gets hashrate history for a specific miner.
   * @param minerId - The UUID of the miner.
   * @param duration - Optional hours of data to retrieve (default: 24).
   */
  getHashrateHistory(
    minerId: string,
    duration?: number,
  ): Promise<T.ApiResponse<T.GetMinerHashrateResponse>> {
    const params = duration ? `?duration=${duration}` : "";
    return this.http.get<T.GetMinerHashrateResponse>(
      `/api/v1/miners/${minerId}/hashrate${params}`,
    );
  }
}
