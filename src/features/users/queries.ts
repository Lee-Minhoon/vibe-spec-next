import { queryOptions } from "@tanstack/react-query";

import { fetchUser, fetchUsers } from "./api";
import type { UserListParams } from "./types";

export const userQueryKeys = {
  all: ["users"] as const,
  lists: () => [...userQueryKeys.all, "list"] as const,
  list: (params: UserListParams) => [...userQueryKeys.lists(), params] as const,
  detail: (id: string) => [...userQueryKeys.all, "detail", id] as const,
};

export function userListQueryOptions(params: UserListParams) {
  return queryOptions({
    queryKey: userQueryKeys.list(params),
    queryFn: ({ signal }) => fetchUsers(params, signal),
  });
}

export function userQueryOptions(id: string) {
  return queryOptions({
    queryKey: userQueryKeys.detail(id),
    queryFn: ({ signal }) => fetchUser(id, signal),
  });
}
