import { createFileRoute } from "@tanstack/react-router";

import { readCatalogHtml } from "../lib/catalog.server";

// The catalog is the original static page (public/catalog.html), served as-is.
export async function serveCatalog(request: Request): Promise<Response> {
  const html = await readCatalogHtml();
  if (html !== null) {
    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
    });
  }
  const res = await fetch(new URL("/catalog.html", request.url));
  if (!res.ok) return new Response(null, { status: 302, headers: { Location: "/catalog.html" } });
  return new Response(res.body, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

export const Route = createFileRoute("/")({
  server: { handlers: { GET: ({ request }) => serveCatalog(request) } },
});
