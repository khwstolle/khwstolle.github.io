# GitHub Pages

This repository with the special name `khwstolle.github.io` acts as the root for the
[GitHub Pages](https://pages.github.com/) of the account.
A `CNAME` in `public` serves it at [https://docs.khws.io/](https://docs.khws.io/).

The page at the root is a Docyard site that lists the documentation sites,
built from `content` with the design in `brand`.
If the first element of the path matches another repository in the account,
the content is served from that repository's pages.

## Develop

```sh
docyard dev
docyard build
```

The design in `brand` is shared with the other documentation sites; see its README.
Its `layout.sites` list is the menu of sites in every site's header,
and the cards in `content/index.md` list the same sites.

The build also publishes `/sites.json`, the bar and the sites of the design,
and `/bar/khws-bar.css` with `/bar/khws-bar.js`, which draw them on pages
that are not built with Docyard (see `brand/bar`).
