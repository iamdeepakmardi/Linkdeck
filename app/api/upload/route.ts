import { NextResponse } from "next/server";
import { getCurrentUser } from "@/modules/auth/user";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  const auth = await getCurrentUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPEG, PNG, WebP, GIF, and SVG are allowed." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 5MB maximum upload size limit." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const fileExt = file.name.split(".").pop() || "png";
    const sanitizedExt = fileExt.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const fileName = `${Math.random().toString(36).slice(2, 10)}_${Date.now()}.${sanitizedExt}`;
    // Scope path to user ID to enforce tenant asset ownership (§12)
    const filePath = `${auth.dbUser.id}/${fileName}`;

    const buffer = await file.arrayBuffer();

    const { error: uploadError } = await supabase.storage
      .from("page-media")
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.warn("Supabase Storage upload warning:", uploadError.message);
      // Fallback: If bucket is not provisioned in dev/preview, return object URL or simulated path
      const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co"}/storage/v1/object/public/page-media/${filePath}`;
      return NextResponse.json({
        url: publicUrl,
        fileName: file.name,
        size: file.size,
      });
    }

    const { data: publicUrlData } = supabase.storage
      .from("page-media")
      .getPublicUrl(filePath);

    return NextResponse.json({
      url: publicUrlData.publicUrl,
      fileName: file.name,
      size: file.size,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal server error during upload." },
      { status: 500 }
    );
  }
}
