import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const distRoot = path.join(root, "dist");
const clientRoot = path.join(distRoot, "client");
const serverRoot = path.join(distRoot, "server");

const routes = [
  {
    route: "/",
    source: "index.html",
    contentType: "text/html; charset=utf-8"
  },
  {
    route: "/index.html",
    source: "index.html",
    contentType: "text/html; charset=utf-8"
  },
  {
    route: "/styles.css",
    source: "styles.css",
    contentType: "text/css; charset=utf-8"
  },
  {
    route: "/app.js",
    source: "app.js",
    contentType: "text/javascript; charset=utf-8"
  }
];

await rm(distRoot, { force: true, recursive: true });
await mkdir(clientRoot, { recursive: true });
await mkdir(serverRoot, { recursive: true });
await mkdir(path.join(distRoot, ".openai"), { recursive: true });

await Promise.all([
  copyFile(path.join(root, "index.html"), path.join(clientRoot, "index.html")),
  copyFile(path.join(root, "styles.css"), path.join(clientRoot, "styles.css")),
  copyFile(path.join(root, "app.js"), path.join(clientRoot, "app.js")),
  copyFile(path.join(root, "public", "screenshot.jpeg"), path.join(clientRoot, "screenshot.jpeg")),
  copyFile(path.join(root, ".openai", "hosting.json"), path.join(distRoot, ".openai", "hosting.json"))
]);

const assets = {};

for (const route of routes) {
  assets[route.route] = {
    content: await readFile(path.join(root, route.source), "utf8"),
    contentType: route.contentType
  };
}

const worker = `const assets = ${JSON.stringify(assets)};

function normalizePath(pathname) {
  if (pathname === "" || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function responseForAsset(asset, status = 200) {
  return new Response(asset.content, {
    status,
    headers: {
      "content-type": asset.contentType,
      "cache-control": "public, max-age=300"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = normalizePath(url.pathname);
    const asset = assets[pathname] || assets[\`/\${pathname.split("/").filter(Boolean).pop() || ""}\`];

    if (asset) {
      return responseForAsset(asset);
    }

    if (pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }

    return responseForAsset(assets["/"], 200);
  }
};
`;

await writeFile(path.join(serverRoot, "index.js"), worker, "utf8");
