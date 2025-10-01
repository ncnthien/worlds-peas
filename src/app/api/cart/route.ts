import { db } from "../db";

export async function GET() {
  return Response.json(await db.getCart());
}

export async function DELETE() {
  await db.clearCart();
  return Response.json({});
}
