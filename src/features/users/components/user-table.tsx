"use client";

import { useQuery } from "@tanstack/react-query";

import {
  createDataTableColumnHelper,
  DataTable,
} from "@/components/data-table";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { usersQueryOptions } from "@/features/users/queries";
import type { User, UserRole, UserStatus } from "@/features/users/types";

const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  member: "Member",
  viewer: "Viewer",
};

const statusLabels: Record<UserStatus, string> = {
  active: "Active",
  invited: "Invited",
  suspended: "Suspended",
};

const statusVariants = {
  active: "secondary",
  invited: "outline",
  suspended: "destructive",
} as const satisfies Record<UserStatus, string>;

const columnHelper = createDataTableColumnHelper<User>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: (info) => roleLabels[info.getValue()],
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => (
      <Badge variant={statusVariants[info.getValue()]}>
        {statusLabels[info.getValue()]}
      </Badge>
    ),
  }),
]);

function UserTable() {
  const { data, error, isPending, isFetching, refetch } =
    useQuery(usersQueryOptions);

  if (isPending) {
    return (
      <Skeleton role="status" aria-label="Loading users" className="h-64" />
    );
  }

  if (error) {
    return (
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
    );
  }

  return (
    <DataTable columns={columns} data={data} emptyMessage="No users found." />
  );
}

export { UserTable };
