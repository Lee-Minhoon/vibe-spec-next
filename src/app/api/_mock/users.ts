import { USER_PAGE_SIZE } from "@/features/users/search-params";
import type {
  User,
  UserList,
  UserListParams,
  UserUpdateValues,
} from "@/features/users/types";

const seedUsers: User[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin",
    status: "active",
    joinedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Alan Turing",
    email: "alan@example.com",
    role: "member",
    status: "active",
    joinedAt: "2024-03-02",
  },
  {
    id: "3",
    name: "Grace Hopper",
    email: "grace@example.com",
    role: "admin",
    status: "active",
    joinedAt: "2024-06-21",
  },
  {
    id: "4",
    name: "Linus Torvalds",
    email: "linus@example.com",
    role: "member",
    status: "invited",
    joinedAt: "2026-11-18",
  },
  {
    id: "5",
    name: "Margaret Hamilton",
    email: "margaret@example.com",
    role: "member",
    status: "active",
    joinedAt: "2024-09-09",
  },
  {
    id: "6",
    name: "Dennis Ritchie",
    email: "dennis@example.com",
    role: "viewer",
    status: "suspended",
    joinedAt: "2023-12-01",
  },
  {
    id: "7",
    name: "Barbara Liskov",
    email: "barbara@example.com",
    role: "member",
    status: "active",
    joinedAt: "2025-02-14",
  },
  {
    id: "8",
    name: "Ken Thompson",
    email: "ken@example.com",
    role: "viewer",
    status: "active",
    joinedAt: "2025-05-30",
  },
  {
    id: "9",
    name: "Radia Perlman",
    email: "radia@example.com",
    role: "member",
    status: "invited",
    joinedAt: "2026-10-27",
  },
  {
    id: "10",
    name: "Donald Knuth",
    email: "donald@example.com",
    role: "viewer",
    status: "active",
    joinedAt: "2025-08-08",
  },
  {
    id: "11",
    name: "Katherine Johnson",
    email: "katherine@example.com",
    role: "member",
    status: "active",
    joinedAt: "2025-12-31",
  },
  {
    id: "12",
    name: "Tim Berners-Lee",
    email: "tim@example.com",
    role: "admin",
    status: "suspended",
    joinedAt: "2023-07-04",
  },
];

const store = globalThis as typeof globalThis & { mockUsers?: User[] };

store.mockUsers ??= seedUsers.map((user) => ({ ...user }));

const mockUsers = store.mockUsers;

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

  const start = (params.page - 1) * USER_PAGE_SIZE;

  return {
    items: sorted.slice(start, start + USER_PAGE_SIZE),
    total: filtered.length,
  };
}

export async function getUser(id: string): Promise<User | undefined> {
  return mockUsers.find((user) => user.id === id);
}

export async function updateUser(
  id: string,
  values: UserUpdateValues,
): Promise<User | undefined> {
  const user = mockUsers.find((candidate) => candidate.id === id);

  if (!user) {
    return undefined;
  }

  Object.assign(user, values);

  return user;
}
