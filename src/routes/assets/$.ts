import { createFileRoute } from "@tanstack/react-router";
import { fetchUpstream } from "../../lib/sim-proxy.server";

// Shared /assets/* files not shipped locally (e.g. dpr.js used by simulations) come from upstream.
export const Route = createFileRoute("/assets/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const p = params._splat ?? "";
        if (!p || p.includes("..")) return new Response(null, { status: 400 });
        try {
          const asset = await fetchUpstream(`/assets/${p}`);
          if (!asset) return new Response(null, { status: 404 });
          return new Response(asset.buf, {
            headers: { "Content-Type": asset.contentType, "Cache-Control": "public, max-age=3600" },
          });
        } catch {
          return new Response(null, { status: 502 });
        }
      },
    },
  },
});
