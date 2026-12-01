"use client";

import Link from "next/link";

import { createDataTableColumnHelper } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import {
  roleLabels,
  statusLabels,
  statusVariants,
} from "@/features/users/labels";
import type { User } from "@/features/users/types";
import { formatDate } from "@/lib/date";

const columnHelper = createDataTableColumnHelper<User>();

const userTableColumns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => (
      <Link
        href={`/users/${info.row.original.id}`}
        className="font-medium underline-offset-4 hover:underline"
      >
        {info.getValue()}
      </Link>
    ),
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
