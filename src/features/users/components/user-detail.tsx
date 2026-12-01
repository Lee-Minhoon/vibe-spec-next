import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  roleLabels,
  statusLabels,
  statusVariants,
} from "@/features/users/labels";
import type { User } from "@/features/users/types";
import { formatDate } from "@/lib/date";

function UserDetail({ user }: { user: User }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2">
          <dt className="text-muted-foreground">Role</dt>
          <dd>{roleLabels[user.role]}</dd>
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            <Badge variant={statusVariants[user.status]}>
              {statusLabels[user.status]}
            </Badge>
          </dd>
          <dt className="text-muted-foreground">Joined</dt>
          <dd>
            <time dateTime={user.joinedAt}>{formatDate(user.joinedAt)}</time>
          </dd>
        </dl>
      </CardContent>
    </Card>
  );
}

export { UserDetail };
