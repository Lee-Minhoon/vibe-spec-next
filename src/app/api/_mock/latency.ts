import { setTimeout as sleep } from "node:timers/promises";

const SIMULATED_LATENCY_MS = 1000;

export function simulateLatency(): Promise<void> {
  return sleep(SIMULATED_LATENCY_MS);
}
