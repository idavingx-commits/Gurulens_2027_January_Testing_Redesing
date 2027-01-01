import { type NextRequest } from "next/server";

import { getAuth } from "@/lib/auth";
import { ADMIN_ROLES } from "@/lib/constants";
import { db } from "@/lib/db";
import { getObject, isImageMime, mediaStorageReady, publicMediaUrl } from "@/lib/media";

function localImageFallback(kind: string, label: string): Response {
  const safe = label.replace(/[<>&"]/g, "");
  const fontSize = kind === "cover" ? 64 : 220;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" role="img" aria-label="Media placeholder">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#159eff"/>
      <stop offset="1" stop-color="#0a2b52"/>
    </linearGradient>
  </defs>
  <rect width="640" height="640" fill="url(#g)"/>
  <text x="320" y="360" text-anchor="middle" fill="white" font-family="sans-serif" font-size="${fontSize}" font-weight="700">${safe}</text>
</svg>`;
  return new Response(svg, {
    status: 200,
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, ctx: Ctx): Promise<Response> {
  const { id } = await ctx.params;

  const media = await db.media.findUnique({ where: { id } });
  if (!media) return new Response("Not found", { status: 404 });

  if (media.visibility !== "public") {
    const auth = await getAuth();
    const allowed =
      auth !== null &&
      (auth.user.id === media.ownerId || ADMIN_ROLES.includes(auth.user.role));
    if (!allowed) return new Response("Forbidden", { status: 403 });
  }

  // Public files are served straight from the R2 custom domain so byte-range
  // video requests never flow through the Worker.
  if (media.visibility === "public") {
    const cdnUrl = publicMediaUrl(media.storageKey);
    if (cdnUrl) {
      return new Response(null, {
        status: 302,
        headers: {
          location: cdnUrl,
          "cache-control": "public, max-age=300",
        },
      });
    }
  }

  // Local redesign runs without object storage. Public seed images still need a
  // visible stand-in so profiles do not render as broken images.
  if (!mediaStorageReady() && media.visibility === "public" && isImageMime(media.mimeType)) {
    const owner = await db.user.findUnique({ where: { id: media.ownerId }, select: { name: true } });
    const parts = (owner?.name ?? "GuruLens").trim().split(/\s+/).filter(Boolean);
    const initials =
      parts.length === 0
        ? "GL"
        : parts.length === 1
          ? parts[0]!.slice(0, 2).toUpperCase()
          : `${parts[0]![0]!}${parts[parts.length - 1]![0]!}`.toUpperCase();
    return localImageFallback(media.kind, media.kind === "cover" ? "GuruLens" : initials);
  }

  let upstream: Response;
  try {
    upstream = await getObject(media.storageKey, req.headers.get("range"));
  } catch {
    return new Response("Not found", { status: 404 });
  }

  if (!upstream.ok) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  headers.set("content-type", media.mimeType);
  headers.set("accept-ranges", "bytes");
  headers.set(
    "cache-control",
    media.visibility === "public"
      ? "public, max-age=31536000, immutable"
      : "private, max-age=3600",
  );

  const length = upstream.headers.get("content-length");
  if (length) headers.set("content-length", length);

  const contentRange = upstream.headers.get("content-range");
  if (contentRange) headers.set("content-range", contentRange);

  const etag = upstream.headers.get("etag");
  if (etag) headers.set("etag", etag);

  return new Response(upstream.body, { status: upstream.status, headers });
}
