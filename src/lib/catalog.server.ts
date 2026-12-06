import { readFile } from "node:fs/promises";
import path from "node:path";

const CANDIDATE_PATHS = [
  path.resolve(process.cwd(), "public/catalog.html"),
  path.resolve(process.cwd(), ".output/public/catalog.html"),
  path.resolve(process.cwd(), ".vercel/output/static/catalog.html"),
  path.resolve(process.cwd(), "dist/client/catalog.html"),
];

let cachedCatalogHtml: string | null = null;

export async function readCatalogHtml(): Promise<string | null> {
  if (process.env["NODE_ENV"] === "production" && cachedCatalogHtml !== null) {
    return cachedCatalogHtml;
  }
  for (const candidate of CANDIDATE_PATHS) {
    try {
      const content = await readFile(candidate, "utf-8");
      if (process.env["NODE_ENV"] === "production") {
        cachedCatalogHtml = content;
      }
      return content;
    } catch {
      // Try next candidate path
    }
  }
  return null;
}
