import { db } from "../db";

export async function GET() {
  const products = await db.getProducts();
  return Response.json({ data: products });
}
