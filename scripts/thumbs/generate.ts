// Regenerate static card thumbnails (public/thumbs/<asset>.webp) from GLB models.
// Run from repo root: bun run thumbs
// Requires: bun add -d playwright-core && bun x playwright-core install chromium
// Existing files are skipped; delete stale .webp files first when assets change.
import { chromium } from "playwright-core";
import { execSync, spawn } from "child_process";
import { writeFileSync, mkdirSync, existsSync, cpSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { CARS } from "../../src/data/cars";

// Stage a serving dir with the three.js module, loaders, models and draco decoder.
const root = mkdtempSync(join(tmpdir(), "carent-thumbs-"));
cpSync("scripts/thumbs/page.html", join(root, "page.html"));
cpSync("node_modules/three/build/three.module.js", join(root, "three.module.js"));
mkdirSync(join(root, "loaders"));
mkdirSync(join(root, "utils"));
mkdirSync(join(root, "environments"));
cpSync("node_modules/three/examples/jsm/loaders/GLTFLoader.js", join(root, "loaders/GLTFLoader.js"));
cpSync("node_modules/three/examples/jsm/loaders/DRACOLoader.js", join(root, "loaders/DRACOLoader.js"));
cpSync("node_modules/three/examples/jsm/utils/BufferGeometryUtils.js", join(root, "utils/BufferGeometryUtils.js"));
cpSync("node_modules/three/examples/jsm/environments/RoomEnvironment.js", join(root, "environments/RoomEnvironment.js"));
cpSync("public/models", join(root, "models"), { recursive: true });
cpSync("public/draco", join(root, "draco"), { recursive: true });

const port = 8792;
const server = spawn("python3", ["-m", "http.server", String(port), "-d", root], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));

const exe = execSync("ls ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell", { encoding: "utf8" }).trim().split("\n")[0]!;
const browser = await chromium.launch({ executablePath: exe, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
await page.goto(`http://localhost:${port}/page.html`);
await page.waitForFunction("window.ready === true");

const outDir = "public/thumbs";
mkdirSync(outDir, { recursive: true });
const assets = [...new Set(CARS.map((c) => c.asset))];
let done = 0;
for (const asset of assets) {
  const file = `${outDir}/${asset}.webp`;
  if (existsSync(file)) { done++; continue; }
  const url = await page.evaluate((a) => (window as unknown as { renderAsset: (a: string) => Promise<string> }).renderAsset(a), asset);
  writeFileSync(file, Buffer.from(url.split(",")[1]!, "base64"));
  done++;
  console.log(`${done}/${assets.length} ${asset}`);
}
await browser.close();
server.kill();
console.log("all thumbs generated");