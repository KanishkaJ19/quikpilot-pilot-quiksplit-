import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The page is plain HTML with an inline style and script. No DOM library is
// installed, so these checks read the page source.
const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(resolve(here, "../public/index.html"), "utf8");
const header = html.slice(html.indexOf('<header class="head">'), html.indexOf("</header>"));
const script = html.slice(html.indexOf("<script>"), html.indexOf("</script>"));

describe("group refresh", () => {
  it("[QP-QUIK5-4-1] Shows the refresh button in the header beside the group name", () => {
    expect(header).toMatch(/<h1 id="title"/);
    expect(header).toMatch(/<button[^>]*id="refresh"/);
  });

  it("[QP-QUIK5-4-2] Reloads the whole page when the refresh button is clicked", () => {
    expect(html).toMatch(/id="refresh"[^>]*onclick="[^"]*location\.reload\(\)|getElementById\("refresh"\)[\s\S]*addEventListener\("click"[\s\S]*location\.reload\(\)/);
  });
});
