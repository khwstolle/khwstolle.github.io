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
A documentation site under docs.khws.io takes it, the favicon, the bar, and the menu from this repository
with one setting in its `docyard.toml`:

```toml
[family]
root = "git+https://github.com/khwstolle/khwstolle.github.io"
```

The site must be listed in `[[family.sites]]` of this repository's `docyard.toml`.
Its `docyard.lock` pins the commit of this repository that it builds with,
and `docyard update` moves it to the latest one.
Laco, Evaluators, Backbones, Expath, and Safegraphs use the design this way.

`bar/` holds the bar and the menu for pages that are not built with Docyard.

## Develop

The design preview builds a specimen site
and restarts when `DESIGN.md` or `extra.css` changes.

```sh
docyard design preview brand
docyard design preview brand --host <address>
docyard design preview brand --check
```
