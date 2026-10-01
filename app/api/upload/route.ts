import { NextResponse } from "next/server";
import { getCurrentUser } from "@/modules/auth/user";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

import {
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE,
  isValidImageBytes,
} from "@/lib/upload";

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

    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (!isValidImageBytes(bytes, file.type)) {
      return NextResponse.json(
        { error: "File content does not match the declared image format (MIME sniff mismatch)." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const fileExt = file.name.split(".").pop() || "png";
    const sanitizedExt = fileExt.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const fileName = `${Math.random().toString(36).slice(2, 10)}_${Date.now()}.${sanitizedExt}`;
    // Scope path to user ID to enforce tenant asset ownership (§12)
    const filePath = `${auth.dbUser.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("page-media")
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase Storage upload error:", uploadError.message);
      return NextResponse.json(
        { error: `Storage upload failed: ${uploadError.message}` },
        { status: 500 }
      );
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
