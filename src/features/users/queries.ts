import { queryOptions } from "@tanstack/react-query";

import { fetchUsers } from "./api";
import type { UserListParams } from "./types";

export const userQueryKeys = {
  all: ["users"] as const,
  list: (params: UserListParams) => ["users", "list", params] as const,
};

export function userListQueryOptions(params: UserListParams) {
  return queryOptions({
    queryKey: userQueryKeys.list(params),
    queryFn: ({ signal }) => fetchUsers(params, signal),
  });
}
