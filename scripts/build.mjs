// Builds dist/ for Cloudflare: the homepage at the root, plus the static files of /workshop/ and /academy/.
// PHP files and data/ folders are left out: the Worker in worker/ answers those URLs now.
import { cpSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { page } from "../business/page.mjs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("home", "dist", { recursive: true });
const keep = (src) => !/\.php$/.test(src) && !/\/data(\/|$)/.test(src) && !src.endsWith(".DS_Store");
for (const dir of ["workshop", "academy"]) cpSync(dir, `dist/${dir}`, { recursive: true, filter: keep });
// /business/ and /business/ar/: the work and clients page, made from business/data.mjs.
mkdirSync("dist/business/ar", { recursive: true });
cpSync("business/assets", "dist/business/assets", { recursive: true });
cpSync("business/style.css", "dist/business/style.css");
cpSync("business/hero.js", "dist/business/hero.js");
writeFileSync("dist/business/index.html", page("en"));
writeFileSync("dist/business/ar/index.html", page("ar"));
console.log("dist/ ready");
