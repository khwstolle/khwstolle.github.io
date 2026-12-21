# brand

The Docyard design of the documentation sites under docs.khws.io.
It extends the built-in Pontoon preset,
so the layout comes from the Docyard release a site pins,
and changes its colors to one steel blue with near-neutral grays,
its fonts to Manrope for headings, Source Sans 3 for text, and Source Code Pro for code,
and its corner radius to 0.375rem.

Above the header of every site is a black bar
with links to the profile, the research pages, and the documentation.
The site title in the header opens a menu of the sites.
Both come from `[family]` in the `docyard.toml` of docs.khws.io,
not from this design.

## Use

The design needs Docyard 1.1.0 or later.
Releases are tagged `design-vX.Y.Z`.
A site checks out this directory at a tag
and points `docyard.toml` at its `DESIGN.md`:

```toml
[site]
design = ".brand/brand/DESIGN.md"
```

In the site's docs workflow, before the build:

```yaml
- uses: actions/checkout@v7
  with:
    repository: khwstolle/khwstolle.github.io
    ref: design-v2.1.0
    path: .brand
    sparse-checkout: brand
```

Add `.brand/` to the site's `.gitignore`.
To build the site locally, clone the same tag into `.brand`:

```sh
git clone --branch design-v2.1.0 --depth 1 --filter=blob:none --sparse \
  https://github.com/khwstolle/khwstolle.github.io .brand
git -C .brand sparse-checkout set brand
```

Laco, Evaluators, Backbones, Expath, and Safegraphs use the design this way.
A new release means a new tag and a new `ref` in each of their workflows.

`bar/` holds the bar and the menu for pages that are not built with Docyard.

## Develop

The design preview builds a specimen site
and restarts when `DESIGN.md` or `extra.css` changes.

```sh
docyard design preview brand
docyard design preview brand --host <address>
docyard design preview brand --check
```
