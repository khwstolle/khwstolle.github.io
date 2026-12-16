# The bar for sites without Docyard

`khws-bar.css` and `khws-bar.js` give a hand-built page the docs.khws.io bar
and the project switcher, with the same look as the Docyard design
(see `../DESIGN.md`).

The bar's links and the list of projects are not kept here.
The build of docs.khws.io writes them from `layout` in `DESIGN.md`
to `/sites.json` (`scripts/sites-json.ts`),
and the script reads that file,
so a change to the list is made in `DESIGN.md` only.
The last list is stored in the browser, so the bar is drawn at once on later visits.

The build of docs.khws.io publishes both files at `/bar/`,
so a page served under docs.khws.io loads them from there
and keeps no copy.

Put these in the page.

```html
<link rel="stylesheet" href="/bar/khws-bar.css">
```

```html
<body>
  <div class="khws-bar" data-khws-bar>
    <div class="khws-bar-inner"></div>
  </div>

  <!-- Where the project's own name sits in its header. -->
  <div class="khws-switch" data-khws-switch>
    <button class="khws-switch-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Switch site">
      <span>Project name</span>
      <svg class="khws-switch-chevrons" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>
      </svg>
    </button>
  </div>

  <script src="/bar/khws-bar.js"></script>
</body>
```

The current site is the entry whose path is the page's path.
Colors follow the page's `color-scheme`, so a host that switches modes
with its own attribute needs `color-scheme` set along with it.
