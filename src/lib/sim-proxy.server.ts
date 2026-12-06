import https from "node:https";

// Ported from the original Express server (server.js): proxies NeoFamily simulations and rebrands them as EduSAT Academy.
export const UPSTREAM = "https://lab.neofamily.ru";
export const READY_SLUGS = new Set<string>([
  "biology-science",
  "centrifugation",
  "chromatography",
  "labeled-atoms",
  "electrophoresis",
  "data-analysis",
  "cell-structure",
  "endosymbiosis",
  "secretory-pathway",
  "viruses",
  "virus-or-bacteria",
  "phagocytosis",
  "cytoskeleton",
  "motor-proteins",
  "bilayer",
  "fluidity",
  "diffusion",
  "osmosis",
  "plasmolysis",
  "na-k-pump",
  "protein-folding",
  "enzyme",
  "enzyme-rate",
  "carbohydrates",
  "polynucleotide",
  "atp",
  "replication",
  "transcription",
  "translation",
  "protein-synthesis-tasks",
  "chromatin",
  "chromosomes",
  "cell-division",
  "gametogenesis",
  "embryogenesis",
  "germ-layers",
  "chromosome-set",
  "experiment",
  "experiment-variables",
  "atp-cell",
  "energy-metabolism",
  "fermentation",
  "photosynthesis",
  "aerobes",
  "mendel",
  "pedigree",
  "morgan",
  "hardy-weinberg",
  "brain",
  "eye",
  "digestive-system",
  "urinary-system",
  "heart-contraction",
  "respiratory-system",
  "muscle-contraction",
  "homologs-analogs",
  "insect-metamorphosis",
  "root-vowels",
  "pre-pri",
  "suffixes",
  "verb-endings",
  "ne-spelling",
  "slitno-razdelno",
  "n-nn",
  "stress",
  "paronyms",
  "word-forms",
  "grammar-errors",
  "commas",
  "introductory-words",
  "parts-of-speech",
  "expressive-means",
  "idioms",
  "trivial-names",
  "atom-structure",
  "states-of-matter",
  "balancing",
  "oxidation-states",
  "inorganic-classes",
  "reaction-signs",
  "cuso4-naoh",
  "naoh-h2so4",
  "chemical-bonds",
  "electrolysis",
  "alkali-properties",
  "acid-properties",
  "complex-substances",
  "cuso4-fe",
  "sulfur-combustion",
  "nh3-oxidation",
  "na-h2o",
  "redox",
  "alkane-properties",
  "alkyne-properties",
  "alkene-properties",
  "calculations-26",
  "calculations-27",
  "calculations-28",
  "calculations-34",
]);
const BIO_SLUGS = new Set<string>([
  "biology-science",
  "centrifugation",
  "chromatography",
  "labeled-atoms",
  "electrophoresis",
  "data-analysis",
  "cell-structure",
  "endosymbiosis",
  "secretory-pathway",
  "viruses",
  "virus-or-bacteria",
  "phagocytosis",
  "cytoskeleton",
  "motor-proteins",
  "bilayer",
  "fluidity",
  "diffusion",
  "osmosis",
  "plasmolysis",
  "na-k-pump",
  "protein-folding",
  "enzyme",
  "enzyme-rate",
  "carbohydrates",
  "polynucleotide",
  "atp",
  "replication",
  "transcription",
  "translation",
  "protein-synthesis-tasks",
  "chromatin",
  "chromosomes",
  "cell-division",
  "gametogenesis",
  "embryogenesis",
  "germ-layers",
  "chromosome-set",
  "experiment",
  "experiment-variables",
  "atp-cell",
  "energy-metabolism",
  "fermentation",
  "photosynthesis",
  "aerobes",
  "mendel",
  "pedigree",
  "morgan",
  "hardy-weinberg",
  "brain",
  "eye",
  "digestive-system",
  "urinary-system",
  "heart-contraction",
  "respiratory-system",
  "muscle-contraction",
  "homologs-analogs",
  "insect-metamorphosis",
]);
const CHEM_SLUGS = new Set<string>([
  "trivial-names",
  "atom-structure",
  "states-of-matter",
  "balancing",
  "oxidation-states",
  "inorganic-classes",
  "reaction-signs",
  "cuso4-naoh",
  "naoh-h2so4",
  "chemical-bonds",
  "electrolysis",
  "alkali-properties",
  "acid-properties",
  "complex-substances",
  "cuso4-fe",
  "sulfur-combustion",
  "nh3-oxidation",
  "na-h2o",
  "redox",
  "alkane-properties",
  "alkyne-properties",
  "alkene-properties",
  "calculations-26",
  "calculations-27",
  "calculations-28",
  "calculations-34",
]);
const RUS_SLUGS = new Set<string>([
  "root-vowels",
  "pre-pri",
  "suffixes",
  "verb-endings",
  "ne-spelling",
  "slitno-razdelno",
  "n-nn",
  "stress",
  "paronyms",
  "word-forms",
  "grammar-errors",
  "commas",
  "introductory-words",
  "parts-of-speech",
  "expressive-means",
  "idioms",
]);
const LOCAL_ASSET_JS: string[] = [
  "edusat-catalog-uz.js",
  "edusat-sim-lang-bio-1.js",
  "edusat-sim-lang-bio-2a.js",
  "edusat-sim-lang-bio-2b.js",
  "edusat-sim-lang-bio-3a.js",
  "edusat-sim-lang-bio-3b.js",
  "edusat-sim-lang-bio-4a.js",
  "edusat-sim-lang-bio-4b.js",
  "edusat-sim-lang-bio-4c.js",
  "edusat-sim-lang-bio-5a.js",
  "edusat-sim-lang-bio-5b.js",
  "edusat-sim-lang-bio-5c.js",
  "edusat-sim-lang-bio-6a.js",
  "edusat-sim-lang-bio-6b.js",
  "edusat-sim-lang-bio-7a.js",
  "edusat-sim-lang-bio-7b.js",
  "edusat-sim-lang.js",
  "theme.js",
];

type Entry = { contentType: string; buf: ArrayBuffer };
const cache = new Map<string, Entry>();
const inflight = new Map<string, Promise<Entry | null>>();
const MAX_CACHE = 300;
const upstreamAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 24,
  keepAliveMsecs: 15000,
});

function requestOnce(urlStr: string, redirectsLeft = 3): Promise<Entry | null> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      urlStr,
      {
        agent: upstreamAgent,
        timeout: 25000,
        headers: {
          "User-Agent": "EduSAT-Academy/1.0",
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      },
      (res) => {
        const status = res.statusCode ?? 0;
        if (status >= 300 && status < 400 && res.headers.location && redirectsLeft > 0) {
          res.resume();
          const nextUrl = new URL(res.headers.location, urlStr).toString();
          resolve(requestOnce(nextUrl, redirectsLeft - 1));
          return;
        }
        if (status >= 500) {
          res.resume();
          reject(new Error(`Upstream HTTP ${status}`));
          return;
        }
        if (status < 200 || status >= 300) {
          res.resume();
          resolve(null);
          return;
        }
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          const joined = Buffer.concat(chunks);
          const buf = joined.buffer.slice(joined.byteOffset, joined.byteOffset + joined.byteLength);
          resolve({
            contentType: res.headers["content-type"] ?? "application/octet-stream",
            buf,
          });
        });
        res.on("error", reject);
      },
    );
    req.on("timeout", () => {
      req.destroy(new Error("Upstream request timeout"));
    });
    req.on("error", reject);
  });
}

async function requestWithRetry(upstreamPath: string): Promise<Entry | null> {
  const url = `${UPSTREAM}${upstreamPath}`;
  let lastErr: unknown = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await requestOnce(url);
    } catch (err) {
      lastErr = err;
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}

export async function fetchUpstream(upstreamPath: string): Promise<Entry | null> {
  const cached = cache.get(upstreamPath);
  if (cached) return cached;

  const pending = inflight.get(upstreamPath);
  if (pending) return pending;

  const work = (async () => {
    try {
      const entry = await requestWithRetry(upstreamPath);
      if (!entry) return null;
      if (cache.size >= MAX_CACHE) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
      }
      cache.set(upstreamPath, entry);
      return entry;
    } finally {
      inflight.delete(upstreamPath);
    }
  })();

  inflight.set(upstreamPath, work);
  return work;
}

function getSubjectLangScripts(slug: string): string {
  const prefix = BIO_SLUGS.has(slug)
    ? "edusat-sim-lang-bio"
    : CHEM_SLUGS.has(slug)
      ? "edusat-sim-lang-chem"
      : RUS_SLUGS.has(slug)
        ? "edusat-sim-lang-rus"
        : "";
  if (!prefix) return "";
  return LOCAL_ASSET_JS.filter((f) => f.startsWith(prefix))
    .map((f) => `<script src="/assets/${f}"></script>`)
    .join("");
}

export const SIM_BRIDGE_HTML = `
<style data-theme-skip>
  html { scrollbar-gutter: auto !important; }
  html, body, * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  html::-webkit-scrollbar, body::-webkit-scrollbar, *::-webkit-scrollbar { width: 0 !important; height: 0 !important; display: none !important; background: transparent !important; }
  .telegram-link, a[href*="t.me"], a[href*="vk.com"], a[href*="wikipedia.org"], lab-open-app, .lab-open-in { display: none !important; }
  .ed-sim-brand { display: inline-flex; align-items: center; gap: 6px; pointer-events: none; user-select: none; }
</style>
<script>
(function(){
  var CSS_HIDE = 'html { scrollbar-gutter: auto !important; } html, body, * { scrollbar-width: none !important; -ms-overflow-style: none !important; } html::-webkit-scrollbar, body::-webkit-scrollbar, *::-webkit-scrollbar { width: 0 !important; height: 0 !important; display: none !important; background: transparent !important; } .telegram-link, a[href*="t.me"], a[href*="vk.com"], a[href*="wikipedia.org"], lab-open-app, .lab-open-in { display: none !important; } .ed-sim-brand { pointer-events: none; user-select: none; }';
  function findCatalogModalWindow() {
    var w = window;
    while (w) {
      try {
        if (w.parent && w.parent !== w) {
          if (w.parent.document && w.parent.document.getElementById('simModal')) {
            return w.parent;
          }
          w = w.parent;
          continue;
        }
      } catch (e) {}
      break;
    }
    return null;
  }
  function findStandaloneAppRoot() {
    var cur = window;
    while (cur) {
      try {
        if (cur.parent && cur.parent !== cur && cur.parent.location && cur.parent.location.origin === cur.location.origin) {
          cur = cur.parent;
          continue;
        }
      } catch (e) {}
      break;
    }
    return cur;
  }
  function cleanDoc(doc) {
    if (!doc || !doc.documentElement) return;
    try {
      if (!doc.getElementById('ed-sim-clean-css')) {
        var st = doc.createElement('style');
        st.id = 'ed-sim-clean-css';
        st.setAttribute('data-theme-skip', '');
        st.textContent = CSS_HIDE;
        (doc.head || doc.documentElement).appendChild(st);
      }
      doc.querySelectorAll('.telegram-link, a[href*="t.me"], a[href*="vk.com"]').forEach(function(el) {
        el.remove();
      });
      doc.querySelectorAll('a.back').forEach(function(back) {
        var lang = 'ru';
        try { lang = (window.EDUSAT_SIM_LANG && window.EDUSAT_SIM_LANG.get()) || localStorage.getItem('edusat-lang') || 'ru'; } catch (e) {}
        back.removeAttribute('target');
        back.setAttribute('href', lang === 'uz' ? '/?lang=uz' : '/');
        if (back.textContent && /NeoFamily/i.test(back.textContent)) {
          back.textContent = back.textContent.replace(/Лаборатория\\s+NeoFamily|NeoFamily/gi, 'EduSAT Academy');
        }
        if (!back.__edHooked) {
          back.__edHooked = true;
          back.addEventListener('click', function(e) {
            var curLang = 'ru';
            try { curLang = (window.EDUSAT_SIM_LANG && window.EDUSAT_SIM_LANG.get()) || localStorage.getItem('edusat-lang') || 'ru'; } catch (err) {}
            var targetUrl = curLang === 'uz' ? '/?lang=uz' : '/';
            back.removeAttribute('target');
            back.setAttribute('href', targetUrl);
            var modalWin = findCatalogModalWindow();
            if (modalWin) {
              e.preventDefault();
              modalWin.postMessage({ type: 'edusat:close-sim' }, '*');
            } else {
              e.preventDefault();
              findStandaloneAppRoot().location.href = targetUrl;
            }
          });
        }
      });
      doc.querySelectorAll('a[href*="neofamily.ru"]').forEach(function(a) {
        a.removeAttribute('href');
        a.classList.add('ed-sim-brand');
      });
      doc.querySelectorAll('img').forEach(function(img) {
        var s = img.getAttribute('src') || '';
        if (s.indexOf('iVBORw0KGgoAAAANSUhEUgAAAZAAAABU') >= 0 || /neofamily\\.png/i.test(s) || /NeoFamily/i.test(img.alt || '')) {
          img.src = '/assets/edusat-sim-brand.svg';
          img.alt = 'EduSAT Academy';
        }
      });
    } catch (e) {}
  }
  function attachNested() {
    document.querySelectorAll('iframe').forEach(function(fr) {
      if (fr.__edWatched) return;
      fr.__edWatched = true;
      var run = function() {
        try {
          if (!fr.contentDocument) return;
          cleanDoc(fr.contentDocument);
          if (window.MutationObserver && !fr.contentDocument.__edMo) {
            var mo = new MutationObserver(function() { cleanDoc(fr.contentDocument); });
            fr.contentDocument.__edMo = mo;
            mo.observe(fr.contentDocument.documentElement, { childList: true, subtree: true });
            setTimeout(function() { mo.disconnect(); }, 4000);
          }
        } catch (e) {}
      };
      fr.addEventListener('load', run);
      run();
    });
  }
  cleanDoc(document);
  attachNested();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { cleanDoc(document); attachNested(); });
  }
  window.addEventListener('load', function() { cleanDoc(document); attachNested(); });
})();
</script>`;

export function transformSimulationHtml(rawHtml: string, slug: string): string {
  let html = rawHtml;
  // Strip upstream favicons and inject EduSAT icons
  html = html.replace(/<link\b[^>]*rel=["'][^"']*icon[^"']*["'][^>]*>/gi, "");
  const headInject = `<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml">`;
  html = /<head[^>]*>/i.test(html)
    ? html.replace(/(<head[^>]*>)/i, `$1${headInject}`)
    : `${headInject}\n${html}`;
  // Remove external Telegram links inside the simulation header
  html = html.replace(/<a\b[^>]*class="[^"]*\btelegram-link\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi, "");
  // Remove external neofamily brand anchor wrapper (keep brand box non-navigating & EduSAT branded)
  html = html.replace(
    /<a\b([^>]*?)href="https?:\/\/neofamily\.ru\/?"([^>]*)>([\s\S]*?)<\/a>/gi,
    (_m: string, _pre: string, _post: string, inner: string) => {
      const cleaned = inner
        .replace(/src="data:image\/png;base64,[^"]*"/gi, 'src="/assets/edusat-sim-brand.svg"')
        .replace(/src="neofamily\.png"/gi, 'src="/assets/edusat-sim-brand.svg"')
        .replace(/alt="NeoFamily"/gi, 'alt="EduSAT Academy"');
      return `<span class="brand ed-sim-brand">${cleaned}</span>`;
    },
  );
  // Rewrite base64 or relative NeoFamily brand images anywhere else in header
  html = html.replace(
    /src="data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAABU[^"]*"/gi,
    'src="/assets/edusat-sim-brand.svg"',
  );
  html = html.replace(
    /https?:\/\/lab\.neofamily\.ru\/neofamily\.png/gi,
    "/assets/edusat-sim-brand.svg",
  );
  html = html.replace(/src="neofamily\.png"/gi, 'src="/assets/edusat-sim-brand.svg"');
  // Rewrite simulation subpaths vs bare root accurately BEFORE replacing brand name
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/(assets\/[^"<\s]*)/gi, "/$1");
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/([a-z0-9-]+(?:\/[^"<\s]*)?)/gi, "/sim/$1");
  html = html.replace(/href="https?:\/\/lab\.neofamily\.ru\/?"/gi, 'href="/"');
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/?/gi, "/");
  html = html.replace(/lab\.neofamily\.ru(?:\/[a-z0-9-]*)?/gi, "EduSAT Academy");
  html = html.replace(/Лаборатория\s+NeoFamily/gi, "EduSAT Academy");
  html = html.replace(
    /(^|[^a-zA-Z0-9_./:-])NeoFamily(?![._-](?:ru|com|org|net|lab))/gi,
    "$1EduSAT Academy",
  );
  // Inject runtime bilingual engine synchronously right after theme.js (or <head>) before sim scripts execute
  const subjectBundle = getSubjectLangScripts(slug);
  const langScripts = `<script>window.__EDUSAT_SIM_SLUG=${JSON.stringify(slug)};</script><script src="/assets/edusat-sim-lang.js"></script>${subjectBundle}`;
  if (/<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>/i.test(html)) {
    html = html.replace(
      /(<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>)/i,
      `$1\n${langScripts}`,
    );
  } else if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/(<head[^>]*>)/i, `$1\n${langScripts}`);
  } else {
    html = `${langScripts}\n${html}`;
  }
  // Inject parent modal bridge & link cleanup just before </body>
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${SIM_BRIDGE_HTML}</body>`);
  } else {
    html += SIM_BRIDGE_HTML;
  }
  return html;
}
