import { queryOptions } from "@tanstack/react-query";

import { fetchUsers } from "./api";

export const usersQueryOptions = queryOptions({
  queryKey: ["users"],
  queryFn: ({ signal }) => fetchUsers(signal),
});
