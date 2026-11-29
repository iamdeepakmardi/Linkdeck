import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { sanitizeUrl } from "@/modules/widgets/security";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  if (!token || token.length < 16) {
    return NextResponse.json({ error: "Invalid download token." }, { status: 400 });
  }

  const order = await db.order.findUnique({
    where: { download_token: token },
    include: { product: true },
  });

  if (!order || order.status !== "paid" || !order.product) {
    return NextResponse.json({ error: "Download unavailable or unpaid." }, { status: 404 });
  }

  if (order.product.file_path) {
    const supabase = await createClient();
    const { data, error } = await supabase.storage
      .from("page-media")
      .createSignedUrl(order.product.file_path, 300);

    if (!error && data?.signedUrl) {
      return NextResponse.redirect(data.signedUrl);
    }
  }

  const safeExternal = sanitizeUrl(order.product.external_url || undefined);
  if (safeExternal !== "#") {
    return NextResponse.redirect(safeExternal);
  }

  return NextResponse.json({ error: "Asset file not configured." }, { status: 404 });
}
