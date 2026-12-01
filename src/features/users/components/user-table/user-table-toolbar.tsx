"use client";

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
import { roleLabels, statusLabels } from "@/features/users/labels";
import {
  userRoleSchema,
  userRoles,
  userStatuses,
  userStatusSchema,
} from "@/features/users/schemas";
import { userListSearchParams } from "@/features/users/search-params";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

const ALL = "all";

const roleItems = [
  { value: ALL, label: "All roles" },
  ...userRoles.map((role) => ({ value: role, label: roleLabels[role] })),
];

const statusItems = [
  { value: ALL, label: "All statuses" },
  ...userStatuses.map((status) => ({
    value: status,
    label: statusLabels[status],
  })),
];

function UserTableToolbar() {
  const [{ search, role, status }, setParams] =
    useQueryStates(userListSearchParams);
  const [searchInput, setSearchInput] = useState(search);
  const commitSearch = useDebouncedCallback(
    (value: string) => setParams({ search: value, page: 1 }),
    300,
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="search"
        aria-label="Search users"
        placeholder="Search by name or email"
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
        <SelectTrigger aria-label="Filter by role" className="w-32">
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
        <SelectTrigger aria-label="Filter by status" className="w-32">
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
