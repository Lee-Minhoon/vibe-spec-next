import { fetchJson } from "@/lib/api";

import { userListSchema, userSchema } from "./schemas";
import { serializeUserListParams } from "./search-params";
import type { User, UserList, UserListParams, UserUpdateValues } from "./types";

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

export function updateUser(
  id: string,
  values: UserUpdateValues,
): Promise<User> {
  return fetchJson(`/users/${encodeURIComponent(id)}`, userSchema, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
}
