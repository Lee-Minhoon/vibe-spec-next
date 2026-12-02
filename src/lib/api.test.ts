import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { ApiError, fetchJson, shouldRetryQuery } from "./api";

const schema = z.object({ id: z.string() });

function stubFetch(response: Response) {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
}

async function catchApiError(promise: Promise<unknown>): Promise<ApiError> {
  const error = await promise.then(
    () => undefined,
    (reason: unknown) => reason,
  );

  if (!(error instanceof ApiError)) {
    throw new Error("Expected the promise to reject with an ApiError.");
  }

  return error;
}

describe("fetchJson", () => {
  it("returns the parsed body when it matches the schema", async () => {
    stubFetch(Response.json({ id: "1" }));

    await expect(fetchJson("/users/1", schema)).resolves.toEqual({ id: "1" });
  });

  it("uses the server's own port when no base URL is configured", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");
    vi.stubEnv("PORT", "4321");
    const fetchMock = stubFetch(Response.json({ id: "1" }));

    await fetchJson("/users/1", schema);

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4321/api/users/1",
      undefined,
    );
  });

  it("prefers the configured base URL", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.example.com");
    const fetchMock = stubFetch(Response.json({ id: "1" }));

    await fetchJson("/users/1", schema);

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.example.com/users/1",
      undefined,
    );
  });

  it("rejects a body that does not match the schema without retrying", async () => {
    stubFetch(Response.json({ id: 1 }));

    const error = await catchApiError(fetchJson("/users/1", schema));

    expect(error.code).toBe("unexpected");
    expect(error.retryable).toBe(false);
    expect(error.cause).toBeInstanceOf(z.ZodError);
  });

  it("rejects a body that is not JSON without retrying", async () => {
    stubFetch(new Response("<html>"));

    const error = await catchApiError(fetchJson("/users/1", schema));

    expect(error.code).toBe("unreadable");
    expect(error.retryable).toBe(false);
  });

  it("marks a 404 as not retryable", async () => {
    stubFetch(new Response(null, { status: 404 }));

    const error = await catchApiError(fetchJson("/users/1", schema));

    expect(error.code).toBe("http");
    expect(error.status).toBe(404);
    expect(error.retryable).toBe(false);
  });

  it("marks a 500 as retryable", async () => {
    stubFetch(new Response(null, { status: 500 }));

    const error = await catchApiError(fetchJson("/users/1", schema));

    expect(error.status).toBe(500);
    expect(error.retryable).toBe(true);
  });
});

describe("shouldRetryQuery", () => {
  const notRetryable = new ApiError("Not found.", {
    code: "http",
    status: 404,
    retryable: false,
  });
  const retryable = new ApiError("Server error.", {
    code: "http",
    status: 500,
    retryable: true,
  });

  it("never retries an error that cannot succeed on retry", () => {
    expect(shouldRetryQuery(0, notRetryable)).toBe(false);
  });

  it("retries retryable and unknown errors up to three times", () => {
    expect(shouldRetryQuery(0, retryable)).toBe(true);
    expect(shouldRetryQuery(2, new TypeError("Failed to fetch"))).toBe(true);
    expect(shouldRetryQuery(3, retryable)).toBe(false);
  });
});
