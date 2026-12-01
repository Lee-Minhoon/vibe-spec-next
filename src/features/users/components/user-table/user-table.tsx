"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import { useRouter } from "next/navigation";
import { useQueryStates } from "nuqs";

import { DataTable, type DataTableManualState } from "@/components/data-table";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { userTableColumns } from "@/features/users/components/user-table/user-table-columns";
import { userListQueryOptions } from "@/features/users/queries";
import { userSortFieldSchema } from "@/features/users/schemas";
import {
  USER_PAGE_SIZE,
  userListSearchParams,
} from "@/features/users/search-params";

function UserTable() {
  const router = useRouter();
  const [params, setParams] = useQueryStates(userListSearchParams);

  const { data, error, isPending, isPlaceholderData, isFetching, refetch } =
    useQuery({
      ...userListQueryOptions(params),
      placeholderData: keepPreviousData,
    });

  const manual: DataTableManualState = {
    rowCount: data?.total ?? 0,
    pagination: { pageIndex: params.page - 1, pageSize: USER_PAGE_SIZE },
    onPaginationChange: (pagination) =>
      setParams({ page: pagination.pageIndex + 1 }),
    sorting: params.sort
      ? [{ id: params.sort, desc: params.order === "desc" }]
      : [],
    onSortingChange: ([columnSort]) =>
      setParams({
        sort: userSortFieldSchema.safeParse(columnSort?.id).data ?? null,
        order: columnSort?.desc ? "desc" : "asc",
        page: 1,
      }),
  };

  return (
    <div aria-busy={isFetching}>
      {isPending && (
        <Skeleton role="status" aria-label="Loading users" className="h-64" />
      )}
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Could not load users</AlertTitle>
          <AlertDescription>{error.message}</AlertDescription>
          <AlertAction>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              Try again
            </Button>
          </AlertAction>
        </Alert>
      )}
      {data && !error && (
        <DataTable
          columns={userTableColumns}
          data={data.items}
          manual={manual}
          onRowClick={(user) => router.push(`/users/${user.id}`)}
          emptyMessage="No users found."
          className={cn(
            "transition-opacity",
            isPlaceholderData && "opacity-60",
          )}
        />
      )}
    </div>
  );
}

export { UserTable };
