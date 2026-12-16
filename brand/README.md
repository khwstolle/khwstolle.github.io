# brand

The design of the documentation sites under docs.khws.io, for Docyard.
It is the Pontoon preset painted in shades of one steel blue,
with Manrope for headings, Source Sans 3 for running text, Source Code Pro for code,
and slightly smaller corners.
Every site that uses it shows the same dark bar above its header,
with links to the profile, the research pages, and the documentation.
The title in the header is a menu of the sites, listed in `layout.sites` of `DESIGN.md`.
That list and the bar's links are the only place the sites are named:
the build of this repository writes them to `/sites.json` for the pages that do not use Docyard.
It extends the built-in preset,
so the layout comes from the Docyard release that a site pins.

## Use

The design needs Docyard 1.0.5 or later.
It lives in the `brand` directory of this repository, tagged as `design-vX.Y.Z`.
Check out that directory at a tag inside the site's repository
and point `docyard.toml` at its `DESIGN.md`:

```toml
[site]
design = ".brand/brand/DESIGN.md"
```

In a workflow, add the checkout before the build:

```yaml
- uses: actions/checkout@v4
  with:
    repository: khwstolle/khwstolle.github.io
    ref: design-v2.1.0
    path: .brand
    sparse-checkout: brand
```

Add `.brand/` to the site's `.gitignore`.
To work on a site locally, clone the same tag into `.brand`:

```sh
git clone --branch design-v2.1.0 --depth 1 --filter=blob:none --sparse \
  https://github.com/khwstolle/khwstolle.github.io .brand
git -C .brand sparse-checkout set brand
```

The Pages workflow of this repository publishes `public` only,
so this directory is never deployed.

## Develop

Run the specimen site with Docyard's design preview.
It restarts when `DESIGN.md` or `extra.css` changes.

```sh
docyard design preview brand
docyard design preview brand --host <address>
docyard design preview brand --check
```
