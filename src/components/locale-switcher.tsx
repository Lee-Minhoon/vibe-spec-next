"use client";

import { useLocale, useTranslations } from "next-intl";

import { buttonVariants } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className="flex items-center gap-1">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          aria-current={locale === currentLocale ? "true" : undefined}
          className={buttonVariants({
            variant: locale === currentLocale ? "secondary" : "ghost",
            size: "sm",
          })}
        >
          {t(locale)}
        </Link>
      ))}
    </nav>
  );
}

export { LocaleSwitcher };
