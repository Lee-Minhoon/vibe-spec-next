import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { User } from "@/features/users/types";
import { statusVariants } from "@/features/users/variants";
import { formatDate } from "@/lib/date";

function UserDetail({ user }: { user: User }) {
  const t = useTranslations("Users");
  const locale = useLocale();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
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
