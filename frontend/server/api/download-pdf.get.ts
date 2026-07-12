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

  const allowedHosts = (config.public.MEDIA_HOSTS as string)
    .split(",")
    .map((h) => h.trim())
    .filter(Boolean);

  if (allowedHosts.length === 0) {
    console.error("[download-pdf] NUXT_PUBLIC_MEDIA_HOSTS is not set");
  }

  allowedHosts.push(new URL(config.public.API_URL).host);

  if (target.protocol !== "https:") {
    throw createError({ statusCode: 403, statusMessage: "Protocol not allowed" });
  }

  if (!allowedHosts.includes(target.host)) {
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