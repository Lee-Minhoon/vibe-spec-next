import { simulateLatency } from "../../_mock/latency";
import { getUser } from "../../_mock/users";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/users/[id]">,
) {
  const { id } = await params;

  await simulateLatency();

  const user = await getUser(id);

  if (!user) {
    return Response.json({ message: "User not found." }, { status: 404 });
  }

  return Response.json(user);
}
