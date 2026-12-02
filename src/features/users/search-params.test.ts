import { describe, expect, it } from "vitest";

import { loadUserListParams, serializeUserListParams } from "./search-params";
import type { UserListParams } from "./types";

const defaults: UserListParams = {
  search: "",
  role: null,
  status: null,
  sort: null,
  order: "asc",
  page: 1,
};

describe("serializeUserListParams", () => {
  it("omits every default value", () => {
    expect(serializeUserListParams(defaults)).toBe("");
  });

  it("writes only the values that differ from the defaults", () => {
    expect(
      serializeUserListParams({
        ...defaults,
        search: "ada l",
        role: "admin",
        page: 2,
      }),
    ).toBe("?search=ada+l&role=admin&page=2");
  });

  it("writes the sort field and a descending order", () => {
    expect(
      serializeUserListParams({ ...defaults, sort: "joinedAt", order: "desc" }),
    ).toBe("?sort=joinedAt&order=desc");
  });
});

describe("loadUserListParams", () => {
  it("returns the defaults for an empty query string", () => {
    expect(loadUserListParams("")).toEqual(defaults);
  });

  it("reads valid values", () => {
    expect(
      loadUserListParams("?search=grace&status=invited&sort=name&page=3"),
    ).toEqual({
      ...defaults,
      search: "grace",
      status: "invited",
      sort: "name",
      page: 3,
    });
  });

  it("falls back to the defaults for values it does not recognize", () => {
    expect(loadUserListParams("?role=owner&sort=age&page=abc")).toEqual(
      defaults,
    );
  });

  it("falls back to the first page for a page below one", () => {
    expect(loadUserListParams("?page=0").page).toBe(1);
    expect(loadUserListParams("?page=-3").page).toBe(1);
  });

  it("round-trips through the serializer", () => {
    const params: UserListParams = {
      search: "tim",
      role: "viewer",
      status: "suspended",
      sort: "email",
      order: "desc",
      page: 4,
    };

    expect(loadUserListParams(serializeUserListParams(params))).toEqual(params);
  });
});
