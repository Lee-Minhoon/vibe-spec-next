"use client";

import { useTranslations } from "next-intl";
import { useQueryStates } from "nuqs";
import { useState } from "react";

import { OptionSelect } from "@/components/option-select";
import { Input } from "@/components/ui/input";
import { userRoles, userStatuses } from "@/features/users/schemas";
import { userListSearchParams } from "@/features/users/search-params";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

const ALL = "all";

type FilterSelectProps<TValue extends string> = {
  label: string;
  allLabel: string;
  options: { value: TValue; label: string }[];
  value: TValue | null;
  onChange: (value: TValue | null) => void;
};

function FilterSelect<TValue extends string>({
  label,
  allLabel,
  options,
  value,
  onChange,
}: FilterSelectProps<TValue>) {
  return (
    <OptionSelect
      aria-label={label}
      className="w-32"
      options={[{ value: ALL, label: allLabel }, ...options]}
      value={value ?? ALL}
      onChange={(selected) =>
        onChange(
          options.find((option) => option.value === selected)?.value ?? null,
        )
      }
    />
  );
}

function UserTableToolbar() {
  const t = useTranslations("Users");
  const [{ search, role, status }, setParams] =
    useQueryStates(userListSearchParams);
  const [searchInput, setSearchInput] = useState(search);
  const commitSearch = useDebouncedCallback(
    (value: string) => setParams({ search: value.trim(), page: 1 }),
    300,
  );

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
      <FilterSelect
        label={t("roleFilterLabel")}
        allLabel={t("allRoles")}
        options={userRoles.map((value) => ({
          value,
          label: t(`roles.${value}`),
        }))}
        value={role}
        onChange={(value) => setParams({ role: value, page: 1 })}
      />
      <FilterSelect
        label={t("statusFilterLabel")}
        allLabel={t("allStatuses")}
        options={userStatuses.map((value) => ({
          value,
          label: t(`statuses.${value}`),
        }))}
        value={status}
        onChange={(value) => setParams({ status: value, page: 1 })}
      />
    </div>
  );
}

export { UserTableToolbar };
