import {
  createLoader,
  createSerializer,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

import { sortOrders, userRoles, userSortFields, userStatuses } from "./schemas";

export const USER_PAGE_SIZE = 10;

export const userListSearchParams = {
  search: parseAsString.withDefault(""),
  role: parseAsStringLiteral(userRoles),
  status: parseAsStringLiteral(userStatuses),
  sort: parseAsStringLiteral(userSortFields),
  order: parseAsStringLiteral(sortOrders).withDefault("asc"),
  page: parseAsInteger.withDefault(1),
};

export const loadUserListParams = createLoader(userListSearchParams);

export const serializeUserListParams = createSerializer(userListSearchParams);
