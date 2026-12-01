import { mockUsers } from "./mocks";
import { USER_PAGE_SIZE } from "./search-params";
import type { User, UserList, UserListParams } from "./types";

export async function listUsers(params: UserListParams): Promise<UserList> {
  const search = params.search.trim().toLowerCase();

  const filtered = mockUsers.filter(
    (user) =>
      (!search ||
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)) &&
      (!params.role || user.role === params.role) &&
      (!params.status || user.status === params.status),
  );

  const { sort } = params;
  const direction = params.order === "desc" ? -1 : 1;
  const sorted = sort
    ? [...filtered].sort((a, b) => a[sort].localeCompare(b[sort]) * direction)
    : filtered;

  const start = (Math.max(1, params.page) - 1) * USER_PAGE_SIZE;

  return {
    items: sorted.slice(start, start + USER_PAGE_SIZE),
    total: filtered.length,
  };
}

export async function getUser(id: string): Promise<User | undefined> {
  return mockUsers.find((user) => user.id === id);
}
