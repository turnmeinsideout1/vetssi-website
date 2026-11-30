import { NextResponse, type NextRequest } from "next/server";

/**
 * Access control for the private review preview.
 *
 * noindex alone is not access control, so every non-public deploy requires
 * HTTP Basic credentials, set on the host as PREVIEW_BASIC_AUTH="user:password".
 *
 * Fails closed: a production build that is not the public release and has no
 * credentials configured serves nothing. Local `next dev` is not gated.
 * VETSSI_PREVIEW_OPEN=true opens a preview without a password (still noindex).
 * Set VETSSI_INDEXABLE=true only on the authorised public release.
 */
export const config = {
  matcher: ["/((?!_next/static|favicon.ico).*)"],
};

const REALM = 'Basic realm="VetSSI review preview", charset="UTF-8"';

/** Constant-time comparison that does not leak the expected length. Keep the
 *  credentials ASCII: atob() yields Latin-1. */
function safeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) diff |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return diff === 0;
}

function decodeBasic(header: string | null) {
  if (!header?.startsWith("Basic ")) return null;
  try {
    return atob(header.slice(6).trim());
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  if (process.env.VETSSI_INDEXABLE === "true") {
    // Belt and braces: reviewer notes never exist on the public release.
    if (request.nextUrl.pathname.startsWith("/review")) {
      return new NextResponse("Not found", { status: 404 });
    }
    return NextResponse.next();
  }
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const noindex = { "X-Robots-Tag": "noindex, nofollow" };

  // Explicitly opened preview: no password, still not indexed.
  if (process.env.VETSSI_PREVIEW_OPEN === "true") {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  const expected = process.env.PREVIEW_BASIC_AUTH;
  if (!expected || !expected.includes(":")) {
    return new NextResponse("Review preview access is not configured.", {
      status: 503,
      headers: noindex,
    });
  }

  const supplied = decodeBasic(request.headers.get("authorization"));
  if (supplied === null || !safeEqual(supplied, expected)) {
    return new NextResponse("Authentication required.", {
      status: 401,
      headers: { ...noindex, "WWW-Authenticate": REALM },
    });
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
