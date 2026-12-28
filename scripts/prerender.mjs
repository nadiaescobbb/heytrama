import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");

const server = await createServer({
  root,
  configFile: path.join(root, "vite.config.ts"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

const escapeAttr = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const applyRouteSeoToHtml = (html, config, siteUrl, jsonLd) => {
  const canonicalUrl =
    config.path === "/" ? `${siteUrl}/` : `${siteUrl}${config.path}`;
  const safeTitle = escapeAttr(config.title);
  const safeDesc = escapeAttr(config.description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    );
};

try {
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  const { NOT_FOUND_SEO, ROUTE_SEO, SITE_URL, buildStructuredData } =
    await server.ssrLoadModule("/src/lib/seo.ts");
  const template = await readFile(templatePath, "utf8");

  if (!template.includes('<div id="root"></div>')) {
    throw new Error("Could not find the empty app root in dist/index.html");
  }

  for (const config of Object.values(ROUTE_SEO)) {
    const rendered = render(config.path);
    const rootMarkup = `<div id="root">${rendered}</div>`;
    const jsonLd = buildStructuredData(config);
    const htmlWithRoot = template.replace('<div id="root"></div>', rootMarkup);
    const finalHtml = applyRouteSeoToHtml(htmlWithRoot, config, SITE_URL, jsonLd);

    const outFile =
      config.path === "/"
        ? templatePath
        : path.join(distDir, config.path.slice(1), "index.html");

    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, finalHtml, "utf8");
  }

  // Vercel responde con este archivo y estado 404 cuando la ruta no existe.
  const notFoundHtml = applyRouteSeoToHtml(
    template.replace(
      '<div id="root"></div>',
      `<div id="root">${render("/404")}</div>`,
    ),
    { ...NOT_FOUND_SEO, path: "/404" },
    SITE_URL,
    {},
  )
    .replace('content="index,follow"', 'content="noindex,follow"')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/, "")
    .replace(/\s*<meta\s+property="og:url"[^>]*>/, "")
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");

  await writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");
} finally {
  await server.close();
}
