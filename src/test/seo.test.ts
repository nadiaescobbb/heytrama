import { beforeEach, describe, expect, it } from "vitest";
import { ROUTE_SEO, setSeo, SHARE_IMAGE } from "@/lib/seo";

describe("setSeo", () => {
  beforeEach(() => {
    document.head.innerHTML = `
      <title>HeyTrama</title>
      <meta name="description" content="default" />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href="/" />
      <meta property="og:title" content="og:default" />
      <meta property="og:description" content="og:default" />
      <meta property="og:url" content="og:default" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="default" />
      <meta property="og:image" content="og:default" />
      <meta property="og:image:alt" content="default" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="default" />
      <meta name="twitter:description" content="default" />
      <meta name="twitter:image" content="default" />
    `;
  });

  it("sets document title", () => {
    setSeo({ title: "Test Title", description: "Test desc" });

    expect(document.title).toBe("Test Title");
  });

  it("sets meta description", () => {
    setSeo({ title: "X", description: "Custom description" });

    expect(
      document.querySelector('meta[name="description"]')?.getAttribute("content"),
    ).toBe("Custom description");
  });

  it("sets indexable robots and social card metadata", () => {
    setSeo({ title: "Projects", description: "Project descriptions", path: "/proyectos" });

    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe(
      "index,follow",
    );
    expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(
      "Projects",
    );
    expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute("content")).toBe(
      "Project descriptions",
    );
  });

  it("marks not-found pages as noindex", () => {
    setSeo({
      title: "Not found",
      description: "Missing page",
      path: "/missing",
      noindex: true,
    });

    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe(
      "noindex,follow",
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://www.heytrama.com/missing",
    );
  });

  it("sets canonical URL", () => {
    setSeo({
      title: "X",
      description: "X",
      path: "/proyectos/famvar",
    });

    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe("https://www.heytrama.com/proyectos/famvar");
  });

  it("sets OG tags", () => {
    setSeo({
      title: "OG Title",
      description: "OG Desc",
      path: "/test",
    });

    expect(
      document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
    ).toBe("OG Title");

    expect(
      document.querySelector('meta[property="og:description"]')?.getAttribute("content"),
    ).toBe("OG Desc");

    expect(
      document.querySelector('meta[property="og:url"]')?.getAttribute("content"),
    ).toBe("https://www.heytrama.com/test");

    expect(
      document.querySelector('meta[property="og:type"]')?.getAttribute("content"),
    ).toBe("website");

    expect(
      document.querySelector('meta[property="og:site_name"]')?.getAttribute("content"),
    ).toBe("HeyTrama");
  });

  it("uses the share image when none is provided", () => {
    setSeo({ title: "X", description: "X" });

    for (const selector of [
      'meta[property="og:image"]',
      'meta[name="twitter:image"]',
    ]) {
      expect(document.querySelector(selector)?.getAttribute("content")).toBe(
        SHARE_IMAGE,
      );
    }
  });

  it("keeps route titles and descriptions unique and short enough for Google", () => {
    const routes = Object.values(ROUTE_SEO);

    expect(new Set(routes.map((route) => route.title)).size).toBe(routes.length);
    for (const { title, description } of routes) {
      expect(title.length).toBeLessThanOrEqual(60);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });

  it("uses custom image when provided", () => {
    setSeo({
      title: "X",
      description: "X",
      image: "https://example.com/custom.jpg",
    });

    expect(
      document.querySelector('meta[property="og:image"]')?.getAttribute("content"),
    ).toBe("https://example.com/custom.jpg");
  });

  it("uses custom OG description when provided", () => {
    setSeo({
      title: "X",
      description: "Default description",
      ogDescription: "Custom OG description",
    });

    expect(
      document.querySelector('meta[property="og:description"]')?.getAttribute("content"),
    ).toBe("Custom OG description");
  });

  it("defaults path to root", () => {
    setSeo({ title: "X", description: "X" });

    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe("https://www.heytrama.com/");
  });
});
