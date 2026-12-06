import { createFileRoute } from "@tanstack/react-router";
import { READY_SLUGS } from "../lib/sim-proxy.server";
import { serveCatalog } from "./index";

// Root-level simulation paths (e.g. /osmosis/) redirect to the proxied /sim/<slug>/; anything else shows the catalog.
export const Route = createFileRoute("/$slug")({
  server: {
    handlers: {
      GET: ({ request, params }) => {
        if (READY_SLUGS.has(params.slug)) {
          const url = new URL(request.url);
          return new Response(null, {
            status: 302,
            headers: { Location: `/sim/${encodeURIComponent(params.slug)}/${url.search}` },
          });
        }
        return serveCatalog(request);
      },
    },
  },
});
