import type { z } from "zod";

function getApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }

  if (typeof window !== "undefined") {
    return "/api";
  }

  return `http://localhost:${process.env.PORT ?? 3000}/api`;
}

export type ApiErrorCode = "http" | "unreadable" | "unexpected";

type ApiErrorOptions = {
  code: ApiErrorCode;
  status?: number;
  retryable: boolean;
  cause?: unknown;
};

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | undefined;
  readonly retryable: boolean;

  constructor(
    message: string,
    { code, status, retryable, cause }: ApiErrorOptions,
  ) {
    super(message, { cause });
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.retryable = retryable;
  }
}

const MAX_QUERY_RETRIES = 3;

export function shouldRetryQuery(
  failureCount: number,
  error: unknown,
): boolean {
  if (error instanceof ApiError && !error.retryable) {
    return false;
  }

  return failureCount < MAX_QUERY_RETRIES;
}

export async function fetchJson<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  init?: RequestInit,
): Promise<z.infer<TSchema>> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, init);
  const { status } = response;

  if (!response.ok) {
    throw new ApiError(`The request failed with status ${status}.`, {
      code: "http",
      status,
      retryable: status >= 500,
    });
  }

  const body: unknown = await response.json().catch((cause: unknown) => {
    throw new ApiError("The server returned an unreadable response.", {
      code: "unreadable",
      status,
      retryable: false,
      cause,
    });
  });

  const result = schema.safeParse(body);

  if (!result.success) {
    throw new ApiError("The server returned an unexpected response.", {
      code: "unexpected",
      status,
      retryable: false,
      cause: result.error,
    });
  }

  return result.data;
}
