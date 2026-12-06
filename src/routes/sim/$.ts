import { createFileRoute } from "@tanstack/react-router";
import { fetchUpstream, transformSimulationHtml } from "../../lib/sim-proxy.server";

// /sim/<slug>/ → rebranded simulation page; /sim/<slug>/<file> → upstream simulation asset.
export const Route = createFileRoute("/sim/$")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const parts = (params._splat ?? "").split("/").filter(Boolean);
        const slug = parts[0] ?? "";
        if (!/^[a-z0-9-]+$/i.test(slug))
          return new Response("Invalid simulation slug", { status: 400 });
        const tail = parts.slice(1).join("/");
        if (tail.includes("..")) return new Response(null, { status: 400 });
        try {
          if (!tail) {
            const url = new URL(request.url);
            if (!url.pathname.endsWith("/")) {
              return new Response(null, {
                status: 302,
                headers: { Location: `${url.pathname}/${url.search}` },
              });
            }
            const page = await fetchUpstream(`/${slug}/`);
            if (!page) return new Response("Simulation not found", { status: 404 });
            const html = transformSimulationHtml(new TextDecoder().decode(page.buf), slug);
            return new Response(html, {
              headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
            });
          }
          if (tail === "neofamily.png") {
            return new Response(null, {
              status: 302,
              headers: { Location: "/assets/edusat-sim-brand.svg" },
            });
          }
          const asset = await fetchUpstream(`/${slug}/${tail}`);
          if (!asset) return new Response(null, { status: 404 });
          return new Response(asset.buf, {
            headers: { "Content-Type": asset.contentType, "Cache-Control": "public, max-age=3600" },
          });
        } catch {
          if (!tail) {
            const retryHtml = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090822;color:#f4f5ff;font-family:system-ui,-apple-system,sans-serif;text-align:center;padding:24px}.box{max-width:420px;padding:28px;border-radius:18px;background:rgba(20,18,62,.8);border:1px solid rgba(167,139,250,.28)}h1{margin:0 0 10px;font-size:19px}p{margin:0 0 18px;color:#a6abd6;font-size:14px;line-height:1.5}button{border:0;border-radius:10px;padding:10px 20px;font:inherit;font-weight:600;color:#fff;background:linear-gradient(120deg,#7c3aed,#2563eb);cursor:pointer}</style></head><body><div class="box"><h1 id="t">Не удалось загрузить симуляцию</h1><p id="d">Сервер симуляций временно не ответил. Нажмите кнопку ниже, чтобы повторить попытку.</p><button id="b" onclick="location.reload()">Повторить</button></div><script>try{if(localStorage.getItem('edusat-lang')==='uz'||/[?&]lang=uz/.test(location.search)){t.textContent='Simulyatsiyani yuklab boʻlmadi';d.textContent='Simulyatsiya serveri vaqtincha javob bermadi. Qayta urinib koʻring.';b.textContent='Qayta yuklash'}}catch(e){}</script></body></html>`;
            return new Response(retryHtml, {
              status: 502,
              headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
            });
          }
          return new Response("Could not load simulation asset", { status: 502 });
        }
      },
    },
  },
});
