import { setTimeout as sleep } from "node:timers/promises";

import { listUsers } from "@/features/users/data";
import { loadUserListParams } from "@/features/users/search-params";

const SIMULATED_DELAY_MS = 500;

export async function GET(request: Request) {
  const params = loadUserListParams(request);

  await sleep(SIMULATED_DELAY_MS);

  return Response.json(await listUsers(params));
}
