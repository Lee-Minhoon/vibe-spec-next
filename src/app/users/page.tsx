import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { UserTable } from "@/features/users/components/user-table/user-table";
import { UserTableToolbar } from "@/features/users/components/user-table/user-table-toolbar";
import { listUsers } from "@/features/users/data";
import { userQueryKeys } from "@/features/users/queries";
import { loadUserListParams } from "@/features/users/search-params";

export const metadata: Metadata = {
  title: "Users",
};

type UsersPageProps = PageProps<"/users">;

export default function UsersPage({ searchParams }: UsersPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-4">
      <h1 className="font-heading text-sm font-medium">Users</h1>
      <Suspense fallback={<Skeleton className="h-7 w-full sm:w-124" />}>
        <UserTableToolbar />
      </Suspense>
      <Suspense
        fallback={
          <Skeleton role="status" aria-label="Loading users" className="h-64" />
        }
      >
        <PrefetchedUserTable searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PrefetchedUserTable({
  searchParams,
}: Pick<UsersPageProps, "searchParams">) {
  const params = await loadUserListParams(searchParams);
  const queryClient = new QueryClient();

  await queryClient
    .query({
      queryKey: userQueryKeys.list(params),
      queryFn: () => listUsers(params),
    })
    .catch(noop);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserTable />
    </HydrationBoundary>
  );
}
