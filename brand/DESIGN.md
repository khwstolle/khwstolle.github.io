---
name: KHWS
extends: pontoon
version: "2.1.0"
colors:
  primary:
    docyardHue: 250
  secondary:
    docyardHue: 250
  tertiary:
    docyardHue: 250
  quaternary:
    docyardHue: 250
  status:
    info:
      docyardHue: 250
    success:
      docyardHue: 150
    warning:
      docyardHue: 78
    error:
      docyardHue: 28
  surface:
    light: "#ffffff"
    dark: "#111113"
    slate: "#17171a"
  chromaScale: 0.7
typography:
  fonts:
    display: '"Manrope", ui-sans-serif, system-ui, sans-serif'
    body: '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'
    mono: '"Source Code Pro", ui-monospace, monospace'
  link: "https://fonts.googleapis.com/css2?family=Manrope:wght@500..800&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Source+Code+Pro:wght@400;500;600&family=Montserrat:wght@700;800&display=swap"
ui:
  text-dimmed:
    light: "#6b6b73"
    dark: "#82828a"
  text-muted:
    light: "#55555c"
    dark: "#a1a1a8"
  text-toned:
    light: "#2b2b30"
    dark: "#d4d4d8"
  text:
    light: "#2b2b30"
    dark: "#d4d4d8"
  text-highlighted:
    light: "#111113"
    dark: "#f4f4f5"
  bg:
    light: "#ffffff"
    dark: "#111113"
  bg-muted:
    light: "#f5f5f6"
    dark: "#17171a"
  bg-elevated:
    light: "#f0f0f2"
    dark: "#1c1c20"
  bg-accented:
    light: "#e1e1e4"
    dark: "#2a2a30"
  border:
    light: "#d8d8dc"
    dark: "#2a2a30"
  border-muted:
    light: "#e9e9ec"
    dark: "#1f1f24"
  border-accented:
    light: "#a6a6ad"
    dark: "#4a4a52"
  radius: "0.375rem"
  primary:
    light: "#1d5188"
    dark: "#8db7ea"
layout:
  syntax: variables
  network:
    mark: "KHWS.IO"
    url: "https://docs.khws.io/"
    links:
      - label: "Profile"
        to: "https://khws.io/"
      - label: "Research"
        to: "https://research.khws.io/"
      - label: "Docs"
        to: "https://docs.khws.io/"
  sites:
    - label: "All projects"
      to: "https://docs.khws.io/"
    - label: "Laco"
      to: "https://docs.khws.io/laco/"
    - label: "Evaluators"
      to: "https://docs.khws.io/evaluators/"
    - label: "Backbones"
      to: "https://docs.khws.io/backbones/"
    - label: "Expath"
      to: "https://docs.khws.io/expath/"
    - label: "Safegraphs"
      to: "https://docs.khws.io/safegraphs/"
    - label: "Git Third-Party"
      to: "https://docs.khws.io/git-third-party/"
    - label: "Git LFServe"
      to: "https://docs.khws.io/git-lfserve/"
    - label: "Git LFS3"
      to: "https://docs.khws.io/git-lfs3/"
---

# KHWS

The documentation design of the personal projects under docs.khws.io.
It is Pontoon with its own paint:
a floating navigation card and one content card on a canvas,
the same layout, controls, and rules.

One muted steel blue is the only color of the design.
Its deep shade marks links, the focus ring, the primary button,
and the "you are here" markers;
the canvas, the cards, the grays, and the code card are neutral grays,
and the tip callouts and the syntax colors are lighter or darker steps of the same blue.
Only the caution and critical callouts keep their own colors,
because those colors carry meaning.
Dark mode moves to a near-black ground and a light tone of the same blue.

Headings are set in Manrope, running text in Source Sans 3, and code in Source Code Pro;
the name in the bar is Montserrat, as on the P8N sites.
Corners follow the same scale as Pontoon from a smaller radius
(0.375rem: 4.5px chips, 6px controls, 7.5px boxes, 9px cards).

A black bar above the header carries the name KHWS.IO in small white capitals
and links to the profile, the research pages, and the documentation,
so a reader can move between the sites of khws.io.
The link to the documentation is underlined on every docs.khws.io site.
The site title in the header has no mark; it is a field with a chevron
that opens a menu of the documentation sites, with the current one checked.

The design extends the built-in Pontoon preset,
so it follows the Docyard release the site pins.
