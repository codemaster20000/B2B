export type HealthStatus = {
  ok: boolean;
  service: string;
  timestamp: string;
};

export function createHealthStatus(service: string): HealthStatus {
  return {
    ok: true,
    service,
    timestamp: new Date().toISOString()
  };
}
