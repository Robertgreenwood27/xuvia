import { products as localProducts } from "@/lib/products";
import { getProduct, normalizeProduct } from "@/lib/printify";
import { isHiddenProduct } from "@/lib/hidden-products.mjs";

export async function GET(_, { params }) {
  const { id } = params;
  if (isHiddenProduct(id)) return Response.json({ error: "Not found" }, { status: 404 });

  const local = localProducts.find((p) => p.id === id);

  if (process.env.PRINTIFY_API_KEY && process.env.PRINTIFY_SHOP_ID) {
    const printifyId = local?.printifyProductId || id;
    try {
      const raw = await getProduct(printifyId);
      return Response.json({ source: "printify", product: normalizeProduct(raw, local || {}) });
    } catch (err) {
      console.error("Printify product fetch failed:", err.message);
      return Response.json({ error: "fetch failed", detail: err.message }, { status: 500 });
    }
  }

  if (local) return Response.json({ source: "local", product: local });
  return Response.json({ error: "Not found" }, { status: 404 });
}