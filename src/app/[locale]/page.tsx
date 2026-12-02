import { useTranslations } from "next-intl";

import { PageContainer } from "@/components/page-container";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@/i18n/navigation";

const examples = [
  { href: "/sign-in", key: "signIn" },
  { href: "/users", key: "users" },
] as const;

export default function HomePage() {
  const t = useTranslations("Home");

  return (
    <PageContainer>
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-sm font-medium">{t("title")}</h1>
        <p className="text-xs/relaxed text-muted-foreground">
          {t("description")}
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {examples.map((example) => (
          <li key={example.key}>
            <Link href={example.href} className="block">
              <Card className="transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle>{t(`${example.key}.title`)}</CardTitle>
                  <CardDescription>
                    {t(`${example.key}.description`)}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
