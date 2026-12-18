import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";

export function proxy(request: NextRequest) {
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;

  if (!user || !password) {
    return new NextResponse(
      "Acceso no disponible",
      { status: 503 }
    );
  }

  const authorization =
    request.headers.get("authorization") ?? "";

  const expected =
    "Basic " +
    Buffer.from(`${user}:${password}`, "utf8").toString("base64");

  const receivedHash = createHash("sha256")
    .update(authorization)
    .digest();

  const expectedHash = createHash("sha256")
    .update(expected)
    .digest();

  if (timingSafeEqual(receivedHash, expectedHash)) {
    return NextResponse.next();
  }

  return new NextResponse("Acceso restringido", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="ONERABBIT", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/body-language/:path*",
    "/api/objects-performance/:path*",
    "/api/portrait-studies/:path*",
    "/api/selected-faces/:path*",
    "/api/motorsport/:path*",
  ],
};