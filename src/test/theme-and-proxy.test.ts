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
});
