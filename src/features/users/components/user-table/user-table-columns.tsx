"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

import { createDataTableColumnHelper } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/features/users/types";
import { statusVariants } from "@/features/users/variants";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/date";

const columnHelper = createDataTableColumnHelper<User>();

function useUserTableColumns() {
  const t = useTranslations("Users");
  const locale = useLocale();

  return useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: t("columns.name"),
          cell: (info) => (
            <Link
              href={`/users/${info.row.original.id}`}
              className="font-medium underline-offset-4 hover:underline"
            >
              {info.getValue()}
            </Link>
          ),
        }),
        columnHelper.accessor("email", { header: t("columns.email") }),
        columnHelper.accessor("role", {
          header: t("columns.role"),
          cell: (info) => t(`roles.${info.getValue()}`),
        }),
        columnHelper.accessor("status", {
          header: t("columns.status"),
          cell: (info) => (
            <Badge variant={statusVariants[info.getValue()]}>
              {t(`statuses.${info.getValue()}`)}
            </Badge>
          ),
        }),
        columnHelper.accessor("joinedAt", {
          header: t("columns.joinedAt"),
          cell: (info) => (
            <time dateTime={info.getValue()}>
              {formatDate(info.getValue(), locale)}
            </time>
          ),
        }),
      ]),
    [t, locale],
  );
}

export { useUserTableColumns };
