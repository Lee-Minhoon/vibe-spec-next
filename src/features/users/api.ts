import { fetchJson } from "@/lib/api";

import { userListSchema } from "./schemas";
import { serializeUserListParams } from "./search-params";
import type { UserList, UserListParams } from "./types";

export function fetchUsers(
  params: UserListParams,
  signal?: AbortSignal,
): Promise<UserList> {
  return fetchJson(
    `/api/users${serializeUserListParams(params)}`,
    userListSchema,
    { signal },
  );
}
