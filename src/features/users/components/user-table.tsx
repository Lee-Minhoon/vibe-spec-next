"use client";

import {
  createDataTableColumnHelper,
  DataTable,
} from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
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

type UserTableProps = {
  users: User[];
};

function UserTable({ users }: UserTableProps) {
  return (
    <DataTable columns={columns} data={users} emptyMessage="No users found." />
  );
}

export { UserTable };
export type { UserTableProps };
