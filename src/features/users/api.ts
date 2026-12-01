import { fetchJson } from "@/lib/api";

import { userListSchema, userSchema } from "./schemas";
import { serializeUserListParams } from "./search-params";
import type { User, UserList, UserListParams } from "./types";

export function fetchUsers(
  params: UserListParams,
  signal?: AbortSignal,
): Promise<UserList> {
  return fetchJson(`/users${serializeUserListParams(params)}`, userListSchema, {
    signal,
  });
}

export function fetchUser(id: string, signal?: AbortSignal): Promise<User> {
  return fetchJson(`/users/${encodeURIComponent(id)}`, userSchema, { signal });
}
