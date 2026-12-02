"use client";

import { useTranslations } from "next-intl";
import { useQueryStates } from "nuqs";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  userRoleSchema,
  userRoles,
  userStatuses,
  userStatusSchema,
} from "@/features/users/schemas";
import { userListSearchParams } from "@/features/users/search-params";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

const ALL = "all";

function UserTableToolbar() {
  const t = useTranslations("Users");
  const [{ search, role, status }, setParams] =
    useQueryStates(userListSearchParams);
  const [searchInput, setSearchInput] = useState(search);
  const commitSearch = useDebouncedCallback(
    (value: string) => setParams({ search: value, page: 1 }),
    300,
  );

  const roleItems = [
    { value: ALL, label: t("allRoles") },
    ...userRoles.map((role) => ({ value: role, label: t(`roles.${role}`) })),
  ];
  const statusItems = [
    { value: ALL, label: t("allStatuses") },
    ...userStatuses.map((status) => ({
      value: status,
      label: t(`statuses.${status}`),
    })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="search"
        aria-label={t("searchLabel")}
        placeholder={t("searchPlaceholder")}
        className="w-full sm:w-56"
        value={searchInput}
        onChange={(event) => {
          setSearchInput(event.target.value);
          commitSearch(event.target.value);
        }}
      />
      <Select
        items={roleItems}
        value={role ?? ALL}
        onValueChange={(value) =>
          setParams({
            role: userRoleSchema.safeParse(value).data ?? null,
            page: 1,
          })
        }
      >
        <SelectTrigger aria-label={t("roleFilterLabel")} className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roleItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        items={statusItems}
        value={status ?? ALL}
        onValueChange={(value) =>
          setParams({
            status: userStatusSchema.safeParse(value).data ?? null,
            page: 1,
          })
        }
      >
        <SelectTrigger aria-label={t("statusFilterLabel")} className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statusItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export { UserTableToolbar };
