# bar

The docs.khws.io bar and site menu for pages that are not built with Docyard,
styled to match the Docyard design in `../DESIGN.md`.
The build of this repository publishes `khws-bar.css` and `khws-bar.js` at `/bar/`,
so pages under docs.khws.io load them from there.

The script fills the bar and the menu from `/sites.json`,
which the same build writes from `[family]` in `../../docyard.toml`.
It stores the last list in the browser,
so on later visits the bar appears before the request returns.

A page adds these elements:

```html
<link rel="stylesheet" href="/bar/khws-bar.css">
```

```html
<body>
  <div class="khws-bar" data-khws-bar>
    <div class="khws-bar-inner"></div>
  </div>

  <!-- In the page's header, where the project name goes. -->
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

The menu checks the site whose address has the page's path.
The colors follow the page's `color-scheme`,
so a page that switches between light and dark with its own attribute
sets `color-scheme` along with it.
