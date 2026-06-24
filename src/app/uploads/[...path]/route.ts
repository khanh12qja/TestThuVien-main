import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: filePathParts } = await params;
  
  // Construct absolute file path on disk
  const diskPath = path.join(process.cwd(), "public/uploads", ...filePathParts);
  
  // Security check: prevent directory traversal attacks
  const relativePath = path.relative(path.join(process.cwd(), "public/uploads"), diskPath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  if (!fs.existsSync(diskPath)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const fileBuffer = fs.readFileSync(diskPath);
    
    // Determine content type based on extension
    const ext = path.extname(diskPath).toLowerCase();
    let contentType = "application/octet-stream";
    if (ext === ".jpg" || ext === ".jpeg") {
      contentType = "image/jpeg";
    } else if (ext === ".png") {
      contentType = "image/png";
    } else if (ext === ".gif") {
      contentType = "image/gif";
    } else if (ext === ".webp") {
      contentType = "image/webp";
    } else if (ext === ".svg") {
      contentType = "image/svg+xml";
    }

    return new Response(fileBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
