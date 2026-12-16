// Writes the bar and the project list of brand/DESIGN.md to a JSON file, for
// the pages that are not built with Docyard (see brand/bar). DESIGN.md is the
// only place the list is kept; the build of docs.khws.io publishes this file
// as /sites.json.
//
//   bun scripts/sites-json.ts dist/sites.json

const out = process.argv[2];
if (!out) throw new Error("usage: bun scripts/sites-json.ts <output.json>");

const text = await Bun.file("brand/DESIGN.md").text();
const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
if (!front) throw new Error("brand/DESIGN.md has no frontmatter");

const { layout } = Bun.YAML.parse(front) as {
  layout?: { network?: unknown; sites?: unknown };
};
if (!layout?.network || !Array.isArray(layout.sites)) {
  throw new Error("brand/DESIGN.md needs layout.network and layout.sites");
}

await Bun.write(
  out,
  `${JSON.stringify({ version: 1, network: layout.network, sites: layout.sites }, null, 2)}\n`,
);
