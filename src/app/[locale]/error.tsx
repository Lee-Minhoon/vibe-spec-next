"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { StatusScreen } from "@/components/status-screen";
import { Button } from "@/components/ui/button";

type ErrorBoundaryProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const t = useTranslations("ErrorBoundary");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      title={t("title")}
      description={t("description")}
      action={
        <Button variant="outline" onClick={() => retry()}>
          {t("retry")}
        </Button>
      }
    />
  );
}
