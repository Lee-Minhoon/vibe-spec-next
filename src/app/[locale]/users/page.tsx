import {
  dehydrate,
  HydrationBoundary,
  noop,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { UserTable } from "@/features/users/components/user-table/user-table";
import { UserTableToolbar } from "@/features/users/components/user-table/user-table-toolbar";
import { userListQueryOptions } from "@/features/users/queries";
import { loadUserListParams } from "@/features/users/search-params";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Users");

  return { title: t("title") };
}

type UsersPageProps = PageProps<"/[locale]/users">;

export default function UsersPage({ searchParams }: UsersPageProps) {
  const t = useTranslations("Users");

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-4">
      <h1 className="font-heading text-sm font-medium">{t("title")}</h1>
      <Suspense fallback={<Skeleton className="h-7 w-full sm:w-124" />}>
        <UserTableToolbar />
      </Suspense>
      <Suspense
        fallback={
          <Skeleton role="status" aria-label={t("loading")} className="h-64" />
        }
      >
        <PrefetchedUserTable searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PrefetchedUserTable({
  searchParams,
}: Pick<UsersPageProps, "searchParams">) {
  const params = await loadUserListParams(searchParams);
  const queryClient = new QueryClient();

  await queryClient.query(userListQueryOptions(params)).catch(noop);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserTable />
    </HydrationBoundary>
  );
}
