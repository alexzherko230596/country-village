const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const pages = require("./src/pages.json");
const build = path.join(__dirname, "build");
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const urls = [];

for (const page of pages) {
    const dom = new JSDOM(template, { url: "https://syla.by" + page.path, runScripts: "outside-only" });
    const { document } = dom.window;
    dom.window.__PRERENDER__ = true;
    for (const script of document.querySelectorAll("script[src]")) {
        const source = new URL(script.src);
        if (source.origin !== dom.window.location.origin) continue;
        dom.window.eval(fs.readFileSync(path.join(build, source.pathname), "utf8"));
    }
    const canonical = document.querySelector('link[rel="canonical"]')?.href;
    if (canonical !== dom.window.location.href || document.querySelectorAll("h1").length !== 1 ||
        document.title !== page.title || !document.querySelector("script[type='application/ld+json']")) {
        throw new Error("Missing page content or metadata: " + page.path);
    }
    urls.push(canonical);
    const dir = path.join(build, page.path);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), dom.serialize());
    dom.window.close();
}
fs.writeFileSync(path.join(build, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(url => '  <url><loc>' + url + '</loc></url>'),
    '</urlset>'
].join("\n"));
console.log("Rendered:", urls);
