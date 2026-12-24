# khwstolle.github.io

The GitHub Pages site of the account, served at <https://docs.khws.io/>.
A path whose first part names another repository of the account,
such as `/laco/`,
is served from that repository's Pages site.

The page at the root is a Docyard site with one card per project,
listed in `[[family.sites]]` of `docyard.toml`.
`brand/` holds the design that the documentation sites share.

## Build

```sh
docyard dev
docyard build
```

The build writes `/sites.json` from `[family]` in `docyard.toml`.
The workflow in `.github/workflows/docs.yml` adds `/bar/khws-bar.css` and `/bar/khws-bar.js`,
copied from `brand/bar/`, for the pages that are not built with Docyard.

## Adding a project

Add a `[[family.sites]]` entry to `docyard.toml`,
with `sitemap = false` and `llms = false` when the project's site is not built with Docyard,
and name the project in the description at the top of `content/index.md`.
Every site shows the new menu entry once this site is published.
