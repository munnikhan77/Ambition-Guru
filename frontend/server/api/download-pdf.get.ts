import { defineEventHandler, getQuery, createError, setHeader, sendStream } from "h3";

export default defineEventHandler(async (event) => {
  const { url } = getQuery(event);

  if (!url || typeof url !== "string") {
    throw createError({ statusCode: 400, statusMessage: "Missing url parameter" });
  }

  let target: URL;
  try {
    target = new URL(url);
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Invalid url" });
  }

  const config = useRuntimeConfig();
  const allowedHost = new URL(config.public.API_URL).host;
  if (target.host !== allowedHost) {
    throw createError({ statusCode: 403, statusMessage: "URL host not allowed" });
  }

  const upstream = await fetch(target.toString());
  if (!upstream.ok || !upstream.body) {
    throw createError({ statusCode: upstream.status || 502, statusMessage: "Failed to fetch file" });
  }

  const filename = decodeURIComponent(target.pathname.split("/").pop() || "download.pdf");

  setHeader(event, "Content-Type", upstream.headers.get("content-type") || "application/octet-stream");
  setHeader(event, "Content-Disposition", `attachment; filename="${filename}"`);
  const contentLength = upstream.headers.get("content-length");
  if (contentLength) setHeader(event, "Content-Length", contentLength);

  return sendStream(event, upstream.body);
});
