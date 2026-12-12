import fs from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { verifyLocalDownloadToken } from "@/lib/templateStore";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  const payload = verifyLocalDownloadToken(token);

  if (!payload) {
    return NextResponse.json(
      { ok: false, error: "Download link is invalid or expired." },
      { status: 403 },
    );
  }

  const zipsDir = process.env.TEMPLATE_ZIPS_DIR;
  if (!zipsDir) {
    return NextResponse.json(
      { ok: false, error: "Local template directory is not configured." },
      { status: 503 },
    );
  }

  const safeName = path.basename(payload.zipFileName);
  const baseDir = path.resolve(zipsDir);
  const filePath = path.resolve(baseDir, safeName);

  if (!filePath.startsWith(baseDir + path.sep)) {
    return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(filePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Content-Length": String(fileBuffer.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Template ZIP file not found on disk." },
      { status: 404 },
    );
  }
}
