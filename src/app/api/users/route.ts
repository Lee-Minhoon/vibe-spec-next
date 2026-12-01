import { mockUsers } from "@/features/users/mocks";

export async function GET() {
  return Response.json(mockUsers);
}
