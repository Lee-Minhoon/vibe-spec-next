import { usersSchema } from "./schemas";
import type { User } from "./types";

export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
  const response = await fetch("/api/users", { signal });

  if (!response.ok) {
    throw new Error(`Failed to load users (${response.status}).`);
  }

  return usersSchema.parse(await response.json());
}
