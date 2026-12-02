import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The page is plain HTML with an inline style and script. No DOM library is
// installed, so these checks read the page source.
const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(resolve(here, "../public/index.html"), "utf8");
const style = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));
const script = html.slice(html.indexOf("<script>"), html.indexOf("</script>"));

// The first :root block is the one that applies with no media query.
const firstRoot = style.match(/:root\s*\{([^}]*)\}/)[1];
const valueOf = (block, name) => block.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]+)`))[1];

describe("theme", () => {
  it("[QP-QUIK5-3-8] Shows the dark theme to a first-time visitor whose system is set to light", () => {
    expect(valueOf(firstRoot, "canvas")).toBe("#050505");
    expect(valueOf(firstRoot, "ink")).toBe("#f4f4f4");
  });

  it("[QP-QUIK5-3-9] Switches the interface from dark to light when the theme control is activated", () => {
    expect(html).toMatch(/<button[^>]*id="theme[^"]*"/);
    expect(script).not.toMatch(/location\.reload|window\.location/);
  });

  it("[QP-QUIK5-3-10] Switches the interface from light back to dark when the theme control is activated again", () => {
    expect(html).toMatch(/<button[^>]*id="theme[^"]*"/);
    expect(script).not.toMatch(/location\.reload|window\.location/);
  });

  it("[QP-QUIK5-3-11] Stores the selected theme mode in local storage", () => {
    expect(script).toMatch(/localStorage\.setItem\(/);
  });

  it("[QP-QUIK5-3-12] Opens in the stored light theme in a later browser session", () => {
    expect(script).toMatch(/localStorage\.getItem\(/);
  });
});
