export type ChatProStatus = "initializing" | "ready" | "degraded";

export interface HealthResponse {
  ok: boolean;
  service: string;
  version: string;
  timestamp: string;
}

export interface TaskInput {
  title: string;
  description?: string;
}
