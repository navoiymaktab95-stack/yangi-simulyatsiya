import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

import { READY_SLUGS, SIM_BRIDGE_HTML, transformSimulationHtml } from "@/lib/sim-proxy.server";

const ROOT = process.cwd();

function loadThemeInDom(opts: {
  url?: string;
  systemDark?: boolean;
  storedTheme?: string | null;
  topSystemDark?: boolean;
}) {
  const dom = new JSDOM(
    `<!doctype html><html><head></head><body><header><div class="ed-nav-actions" data-theme-slot></div></header><iframe id="childFrame"></iframe></body></html>`,
    { url: opts.url ?? "http://localhost:3000/", runScripts: "outside-only" },
  );
  const { window } = dom;
  if (opts.storedTheme !== undefined) {
    if (opts.storedTheme === null) window.localStorage.removeItem("lab-theme");
    else window.localStorage.setItem("lab-theme", opts.storedTheme);
  }
  const sysDark = !!opts.systemDark;
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({
      matches: sysDark,
      media: "(prefers-color-scheme: dark)",
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  });
  if (opts.topSystemDark !== undefined) {
    Object.defineProperty(window, "top", {
      configurable: true,
      value: {
        matchMedia: () => ({ matches: !!opts.topSystemDark }),
      },
    });
  }

  const themeCode = readFileSync(path.join(ROOT, "public/assets/theme.js"), "utf8");
  const ctx = dom.getInternalVMContext();
  vm.runInContext(themeCode, ctx);
  window.document.dispatchEvent(new window.Event("DOMContentLoaded", { bubbles: true }));
  return dom;
}

describe("Theme persistence across catalog and simulations", () => {
  it("keeps light mode selected on dark OS across toggles, storage events, and iframe L/D mismatches", () => {
    const dom = loadThemeInDom({ systemDark: true, storedTheme: "dark|D" });
    const { window } = dom;
    const labTheme = (window as unknown as { labTheme: { dark: boolean; toggle: () => void } })
      .labTheme;

    expect(labTheme.dark).toBe(true);
    expect(window.document.documentElement.getAttribute("data-theme")).toBe("dark");

    // User switches to light mode
    labTheme.toggle();
    expect(labTheme.dark).toBe(false);
    expect(window.document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.getItem("lab-theme")).toBe("light|D");

    // Simulate a nested iframe with color-scheme: light writing 'light|L'
    window.localStorage.setItem("lab-theme", "light|L");
    window.dispatchEvent(
      new window.StorageEvent("storage", {
        key: "lab-theme",
        newValue: "light|L",
      }),
    );
    window.document.dispatchEvent(new window.Event("visibilitychange"));

    expect(labTheme.dark).toBe(false);
    expect(window.document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.getItem("lab-theme")).toBe("light|L");
  });

  it("never deletes lab-theme when toggling back to OS-matching mode on light OS", () => {
    const dom = loadThemeInDom({ systemDark: false, storedTheme: "dark|L" });
    const { window } = dom;
    const labTheme = (window as unknown as { labTheme: { dark: boolean; toggle: () => void } })
      .labTheme;

    expect(labTheme.dark).toBe(true);
    labTheme.toggle();
    expect(labTheme.dark).toBe(false);
    expect(window.localStorage.getItem("lab-theme")).toBe("light|L");
  });

  it("reads top window matchMedia inside an iframe when systemDark() differs", () => {
    const dom = loadThemeInDom({ systemDark: false, topSystemDark: true, storedTheme: null });
    const { window } = dom;
    const labTheme = (window as unknown as { labTheme: { dark: boolean } }).labTheme;

    expect(labTheme.dark).toBe(true);
  });

  it("catalog.html preserves light theme preference on reload and has both modal theme icons", () => {
    const catalogHtml = readFileSync(path.join(ROOT, "public/catalog.html"), "utf8");
    expect(catalogHtml).toContain('id="simThemeBtn"');
    expect(catalogHtml).toMatch(
      /id="simThemeBtn"[\s\S]{0,400}class="i-moon"[\s\S]{0,400}class="i-sun"/,
    );
    expect(catalogHtml).toContain("var hasStoredTheme = !!localStorage.getItem('lab-theme')");
  });
});

describe("Simulation proxy rebranding, Uzbek bundles, and modal exit", () => {
  it("injects bio-6b, bio-7a, and bio-7b Uzbek translation bundles for matching simulations", () => {
    const sample =
      '<html><head><script src="/assets/theme.js"></script></head><body><h1>Test</h1></body></html>';
    const muscleHtml = transformSimulationHtml(sample, "muscle-contraction");
    const bioScienceHtml = transformSimulationHtml(sample, "biology-science");
    const dataAnalysisHtml = transformSimulationHtml(sample, "data-analysis");

    expect(muscleHtml).toContain("/assets/edusat-sim-lang-bio-6b.js");
    expect(bioScienceHtml).toContain("/assets/edusat-sim-lang-bio-7a.js");
    expect(dataAnalysisHtml).toContain("/assets/edusat-sim-lang-bio-7b.js");
  });

  it("rebrands NeoFamily labels and logo without breaking external domain URLs", () => {
    const raw = `<html><head><title>Осмос — Лаборатория NeoFamily</title></head><body>
      <img src="https://lab.neofamily.ru/neofamily.png" alt="NeoFamily">
      <a class="back" href="https://lab.neofamily.ru/">← Лаборатория NeoFamily</a>
      <a href="https://neofamily.ru/biologiya/task-bank/123">Bank</a>
      <a class="tg" href="https://t.me/neofamily_chem">TG</a>
    </body></html>`;

    const out = transformSimulationHtml(raw, "osmosis");
    expect(out).toContain("<title>Осмос — EduSAT Academy</title>");
    expect(out).toContain("/assets/edusat-sim-brand.svg");
    expect(out).not.toContain("EduSAT Academy.ru");
    expect(out).not.toContain("EduSAT Academy_chem");
    expect(out).toContain("https://neofamily.ru/biologiya/task-bank/123");
  });

  it("traverses ancestor frames in SIM_BRIDGE_HTML so nested srcdoc simulations close the modal", () => {
    expect(SIM_BRIDGE_HTML).toContain("findCatalogModalWindow");
    expect(SIM_BRIDGE_HTML).toContain("findStandaloneAppRoot");
    expect(SIM_BRIDGE_HTML).toContain("edusat:close-sim");
  });

  it("keeps catalog ready simulation cards aligned with READY_SLUGS", () => {
    const catalogHtml = readFileSync(path.join(ROOT, "public/catalog.html"), "utf8");
    const dom = new JSDOM(catalogHtml);
    const cards = [...dom.window.document.querySelectorAll("#grid .sim[data-ready]")];
    const catalogSlugs = new Set(
      cards.map((c) => {
        const href = c.getAttribute("href") || "";
        const m = /\/([^/?#]+)\/?$/.exec(href);
        return m ? m[1] : "";
      }),
    );
    expect(catalogSlugs.size).toBe(READY_SLUGS.size);
    for (const slug of catalogSlugs) {
      expect(READY_SLUGS.has(slug)).toBe(true);
    }
  });

  it("strips upstream favicons and injects EduSAT favicons in proxied simulation HTML", () => {
    const raw = `<html><head>
      <link rel="icon" href="/old-heart.ico">
      <link rel="apple-touch-icon" href="/old-touch.png">
      <title>Осмос</title>
    </head><body><main>Sim</main></body></html>`;
    const out = transformSimulationHtml(raw, "osmosis");
    expect(out).not.toContain("old-heart.ico");
    expect(out).not.toContain("old-touch.png");
    expect(out).toContain('<link rel="icon" href="/favicon.ico" sizes="48x48">');
    expect(out).toContain('<link rel="icon" href="/favicon.svg" type="image/svg+xml">');
  });
});

describe("Dedicated subject window, icons, SEO, and catalog scripts", () => {
  it("provides square favicon.svg and valid binary PNG/ICO icon assets + OG banner", () => {
    const svg = readFileSync(path.join(ROOT, "public/favicon.svg"), "utf8");
    expect(svg).toContain('viewBox="0 0 64 64"');

    const ico = readFileSync(path.join(ROOT, "public/favicon.ico"));
    // ICO header starts with 00 00 01 00
    expect(ico.subarray(0, 4)).toEqual(Buffer.from([0x00, 0x00, 0x01, 0x00]));

    for (const file of [
      "public/icon-192.png",
      "public/apple-touch-icon.png",
      "public/og-image.png",
    ]) {
      const png = readFileSync(path.join(ROOT, file));
      // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
      expect(png.subarray(0, 8)).toEqual(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      );
    }
  });

  it("removes Lovable author/twitter branding from __root.tsx and includes EduSAT icons", () => {
    const rootTsx = readFileSync(path.join(ROOT, "src/routes/__root.tsx"), "utf8");
    expect(rootTsx).not.toContain("@Lovable");
    expect(rootTsx).not.toContain('content: "Lovable"');
    expect(rootTsx).toContain("EduSAT Academy");
    expect(rootTsx).toContain("/favicon.ico");
    expect(rootTsx).toContain("/icon-192.png");
  });

  it("includes dedicated full-window subject view controls and compiles inline catalog scripts cleanly", () => {
    const catalogHtml = readFileSync(path.join(ROOT, "public/catalog.html"), "utf8");
    expect(catalogHtml).toContain('id="subjectWindowBar"');
    expect(catalogHtml).toContain('id="subjWinBackBtn"');
    expect(catalogHtml).toContain('id="subjWinCloseBtn"');
    expect(catalogHtml).toContain('data-subj-win-tab="bio"');
    expect(catalogHtml).toContain('data-subj-win-tab="chem"');
    expect(catalogHtml).toContain('data-subj-win-tab="rus"');
    expect(catalogHtml).toContain("syncSubjectWindow");
    expect(catalogHtml).toContain("setAttribute('data-subject-window'");

    const dom = new JSDOM(catalogHtml);
    const scripts = [...dom.window.document.querySelectorAll("script")].filter(
      (s) => !s.src && s.type !== "application/ld+json",
    );
    expect(scripts.length).toBeGreaterThan(0);
    for (const s of scripts) {
      expect(() => new vm.Script(s.textContent || "")).not.toThrow();
    }
  });

  it("translates catalog simulation cards to Uzbek and switches subject window without runtime errors", () => {
    const catalogHtml = readFileSync(path.join(ROOT, "public/catalog.html"), "utf8");
    const themeJs = readFileSync(path.join(ROOT, "public/assets/theme.js"), "utf8");
    const uzJs = readFileSync(path.join(ROOT, "public/assets/edusat-catalog-uz.js"), "utf8");

    const dom = new JSDOM(catalogHtml, {
      url: "http://localhost:3000/?lang=uz",
      runScripts: "outside-only",
      pretendToBeVisual: true,
      beforeParse(win) {
        win.scrollTo = () => {};
        Object.defineProperty(win, "matchMedia", {
          configurable: true,
          value: () => ({
            matches: false,
            addEventListener: () => {},
            removeEventListener: () => {},
          }),
        });
      },
    });
    const ctx = dom.getInternalVMContext();
    vm.runInContext(themeJs, ctx);
    vm.runInContext(uzJs, ctx);
    const doc = dom.window.document;
    for (const s of [...doc.querySelectorAll("script")]) {
      if (!s.src && s.type !== "application/ld+json") {
        expect(() => vm.runInContext(s.textContent || "", ctx)).not.toThrow();
      }
    }

    expect(doc.documentElement.classList.contains("catalog-pending")).toBe(false);
    expect(doc.documentElement.getAttribute("data-lang")).toBe("uz");
    expect(doc.querySelector('#grid .sim[data-sim-slug="osmosis"] h2')?.textContent).toBe(
      "Yarim oʻtkazuvchan membrana orqali osmos",
    );

    // Open Bio subject window
    (doc.querySelector('[data-nav-subject="bio"]') as HTMLElement | null)?.click();
    expect(doc.documentElement.getAttribute("data-subject-window")).toBe("bio");
    expect(doc.getElementById("subjWinTitle")?.textContent).toBe("Biologiya");
    expect(doc.getElementById("subjWinBackText")?.textContent).toBe("Bosh sahifaga");

    // Toggle RU and back to O'Z cleanly
    (doc.querySelector('#subjectWindowBar [data-lang-btn="ru"]') as HTMLElement | null)?.click();
    expect(doc.documentElement.getAttribute("data-lang")).toBe("ru");
    expect(doc.getElementById("subjWinTitle")?.textContent).toBe("Биология");
    expect(doc.querySelector('#grid .sim[data-sim-slug="osmosis"] h2')?.textContent).toBe(
      "Осмос через полупроницаемую мембрану",
    );

    (doc.querySelector('#subjectWindowBar [data-lang-btn="uz"]') as HTMLElement | null)?.click();
    expect(doc.documentElement.getAttribute("data-lang")).toBe("uz");
    expect(doc.getElementById("subjWinTitle")?.textContent).toBe("Biologiya");

    // Exit subject window
    (doc.getElementById("subjWinBackBtn") as HTMLElement | null)?.click();
    expect(doc.documentElement.getAttribute("data-subject-window")).toBeNull();
  });

  it("translates simulation DOM to Uzbek when ?lang=uz or nested parent window uses uz", () => {
    const simLangJs = readFileSync(path.join(ROOT, "public/assets/edusat-sim-lang.js"), "utf8");
    const dom = new JSDOM(
      `<!doctype html><html><head><title>Осмос через полупроницаемую мембрану</title></head><body><h1>Осмос через полупроницаемую мембрану</h1><button>Добавить соль слева</button></body></html>`,
      { url: "http://localhost:3000/sim/osmosis/?theme=dark&lang=uz", runScripts: "outside-only" },
    );
    const ctx = dom.getInternalVMContext();
    vm.runInContext('window.__EDUSAT_SIM_SLUG="osmosis";', ctx);
    vm.runInContext(simLangJs, ctx);
    dom.window.document.dispatchEvent(new dom.window.Event("DOMContentLoaded", { bubbles: true }));

    expect(dom.window.document.documentElement.getAttribute("data-lang")).toBe("uz");
    expect(dom.window.document.querySelector("h1")?.textContent).toBe(
      "Yarim oʻtkazuvchan membrana orqali osmos",
    );
    expect(dom.window.document.querySelector("button")?.textContent).toBe("Chapga tuz qoʻshish");
  });
});
