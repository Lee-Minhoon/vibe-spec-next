import type { Metadata } from "next";

import { UserTable } from "@/features/users/components/user-table";
import { getUsers } from "@/features/users/queries";

export const metadata: Metadata = {
  title: "Users",
};

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-4">
      <h1 className="font-heading text-sm font-medium">Users</h1>
      <UserTable users={users} />
    </main>
  );
}
