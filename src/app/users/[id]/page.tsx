import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchUser } from "@/features/users/api";
import { UserDetail } from "@/features/users/components/user-detail";
import { ApiError } from "@/lib/api";

export const metadata: Metadata = {
  title: "User",
};

type UserPageProps = PageProps<"/users/[id]">;

export default function UserPage({ params }: UserPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start gap-4 p-4">
      <Link
        href="/users"
        className={buttonVariants({ variant: "ghost", size: "sm" })}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Users
      </Link>
      <Suspense
        fallback={
          <Skeleton
            role="status"
            aria-label="Loading user"
            className="h-40 w-full"
          />
        }
      >
        <LoadedUserDetail params={params} />
      </Suspense>
    </main>
  );
}

async function LoadedUserDetail({ params }: Pick<UserPageProps, "params">) {
  const { id } = await params;
  const user = await fetchUser(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <div className="w-full">
      <UserDetail user={user} />
    </div>
  );
}
