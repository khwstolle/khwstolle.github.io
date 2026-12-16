# khwstolle.github.io

The GitHub Pages site of the account, served at <https://docs.khws.io/>.
A path whose first part names another repository of the account,
such as `/laco/`,
is served from that repository's Pages site.

The page at the root is a Docyard site with one card per project,
in `content/index.md`.
`brand/` holds the design that the documentation sites share.

## Build

```sh
docyard dev
docyard build
```

The workflow in `.github/workflows/docs.yml` runs `docyard build`
and adds three files for the pages that are not built with Docyard:
`/sites.json`, which `scripts/sites-json.ts` writes from `layout` in `brand/DESIGN.md`,
and `/bar/khws-bar.css` and `/bar/khws-bar.js`, copied from `brand/bar/`.

## Adding a project

Add it to `layout.sites` in `brand/DESIGN.md`
and as a card in `content/index.md`,
and name it in the description at the top of that file.
The Docyard sites show the new menu entry
once they pin a design tag that has it.
