"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserEditDialog } from "@/features/users/components/user-edit-dialog";
import { userQueryOptions } from "@/features/users/queries";
import { statusVariants } from "@/features/users/variants";
import { formatDate } from "@/lib/date";

function UserDetail({ id }: { id: string }) {
  const t = useTranslations("Users");
  const locale = useLocale();
  const { data: user } = useSuspenseQuery(userQueryOptions(id));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
        <CardAction>
          <UserEditDialog user={user} />
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2">
          <dt className="text-muted-foreground">{t("columns.role")}</dt>
          <dd>{t(`roles.${user.role}`)}</dd>
          <dt className="text-muted-foreground">{t("columns.status")}</dt>
          <dd>
            <Badge variant={statusVariants[user.status]}>
              {t(`statuses.${user.status}`)}
            </Badge>
          </dd>
          <dt className="text-muted-foreground">{t("columns.joinedAt")}</dt>
          <dd>
            <time dateTime={user.joinedAt}>
              {formatDate(user.joinedAt, locale)}
            </time>
          </dd>
        </dl>
      </CardContent>
    </Card>
  );
}

export { UserDetail };
