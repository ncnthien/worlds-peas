import { db } from "../../db";

export async function PATCH(
  _,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await db.addToCart(Number(id));

  return Response.json({});
}
