import {
  createLoader,
  createParser,
  createSerializer,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

import { sortOrders, userRoles, userSortFields, userStatuses } from "./schemas";

export const USER_PAGE_SIZE = 10;

const parseAsPage = createParser({
  parse(value) {
    const page = parseAsInteger.parse(value);

    return page !== null && page >= 1 ? page : null;
  },
  serialize: String,
});

export const userListSearchParams = {
  search: parseAsString.withDefault(""),
  role: parseAsStringLiteral(userRoles),
  status: parseAsStringLiteral(userStatuses),
  sort: parseAsStringLiteral(userSortFields),
  order: parseAsStringLiteral(sortOrders).withDefault("asc"),
  page: parseAsPage.withDefault(1),
};

export const loadUserListParams = createLoader(userListSearchParams);

export const serializeUserListParams = createSerializer(userListSearchParams);
