import { userUpdateSchema } from "@/features/users/schemas";

import { simulateLatency } from "../../_mock/latency";
import { getUser, updateUser } from "../../_mock/users";

type UserRouteContext = RouteContext<"/api/users/[id]">;

function notFoundResponse() {
  return Response.json({ message: "User not found." }, { status: 404 });
}

export async function GET(_request: Request, { params }: UserRouteContext) {
  const { id } = await params;

  await simulateLatency();

  const user = await getUser(id);

  return user ? Response.json(user) : notFoundResponse();
}

export async function PATCH(request: Request, { params }: UserRouteContext) {
  const { id } = await params;
  const body: unknown = await request.json().catch(() => null);
  const values = userUpdateSchema.safeParse(body);

  await simulateLatency();

  if (!values.success) {
    return Response.json({ message: "Invalid user data." }, { status: 400 });
  }

  const user = await updateUser(id, values.data);

  return user ? Response.json(user) : notFoundResponse();
}
