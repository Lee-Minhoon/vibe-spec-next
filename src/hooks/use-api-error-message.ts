import { useTranslations } from "next-intl";

import { ApiError } from "@/lib/api";

export function useApiErrorMessage() {
  const t = useTranslations("Errors");

  return (error: unknown): string => {
    if (!(error instanceof ApiError)) {
      return t("unknown");
    }

    if (error.code === "http") {
      return t("http", { status: String(error.status) });
    }

    return t(error.code);
  };
}
