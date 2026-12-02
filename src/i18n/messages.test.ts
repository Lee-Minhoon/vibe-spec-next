import { describe, expect, it } from "vitest";

import en from "../../messages/en.json";
import ko from "../../messages/ko.json";

type MessageTree = { [key: string]: string | MessageTree };

function collectKeys(tree: MessageTree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string"
      ? [`${prefix}${key}`]
      : collectKeys(value, `${prefix}${key}.`),
  );
}

describe("messages", () => {
  it("defines the same keys in every locale", () => {
    expect(collectKeys(ko).sort()).toEqual(collectKeys(en).sort());
  });
});
