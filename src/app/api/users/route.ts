import { loadUserListParams } from "@/features/users/search-params";

import { simulateLatency } from "../_mock/latency";
import { listUsers } from "../_mock/users";

export async function GET(request: Request) {
  const params = loadUserListParams(request);

  await simulateLatency();

  return Response.json(await listUsers(params));
}
