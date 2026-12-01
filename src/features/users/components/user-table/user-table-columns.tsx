"use client";

import { createDataTableColumnHelper } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import { roleLabels, statusLabels } from "@/features/users/labels";
import type { User, UserStatus } from "@/features/users/types";
import { formatDate } from "@/lib/date";

const statusVariants = {
  active: "secondary",
  invited: "outline",
  suspended: "destructive",
} as const satisfies Record<UserStatus, string>;

const columnHelper = createDataTableColumnHelper<User>();

const userTableColumns = columnHelper.columns([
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
  columnHelper.accessor("joinedAt", {
    header: "Joined",
    cell: (info) => (
      <time dateTime={info.getValue()}>{formatDate(info.getValue())}</time>
    ),
  }),
]);

export { userTableColumns };
