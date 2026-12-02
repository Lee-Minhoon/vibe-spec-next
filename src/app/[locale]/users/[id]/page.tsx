import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { PageContainer } from "@/components/page-container";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UserDetail } from "@/features/users/components/user-detail";
import { userQueryOptions } from "@/features/users/queries";
import { Link } from "@/i18n/navigation";
import { ApiError } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Users.detail");

  return { title: t("title") };
}

type UserPageProps = PageProps<"/[locale]/users/[id]">;

export default function UserPage({ params }: UserPageProps) {
  const t = useTranslations("Users.detail");

  return (
    <PageContainer>
      <Link
        href="/users"
        className={buttonVariants({
          variant: "ghost",
          size: "sm",
          className: "self-start",
        })}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        {t("back")}
      </Link>
      <Suspense
        fallback={
          <Skeleton role="status" aria-label={t("loading")} className="h-40" />
        }
      >
        <LoadedUserDetail params={params} />
      </Suspense>
    </PageContainer>
  );
}

async function LoadedUserDetail({ params }: Pick<UserPageProps, "params">) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.query(userQueryOptions(id)).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserDetail id={id} />
    </HydrationBoundary>
  );
}
