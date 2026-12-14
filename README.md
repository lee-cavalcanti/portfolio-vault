# N9 — PRIVATE ARCHIVE

**An interactive archive of selected creative work by Lee Cavalcanti.**

A small experimental portfolio interface built with HTML, CSS and vanilla JavaScript. Designed as a digital archive with a floppy-disk access interaction and a randomized project carousel.

## SYSTEM OVERVIEW

- **Interface:** HTML5
- **Styling:** CSS3
- **Interaction:** Vanilla JavaScript
- **Deployment:** GitHub Pages
- **Dependencies:** None

## INSTALLATION

1. Upload `index.html`, `style.css`, `script.js` and the `img/` directory to the repository root.
2. Add project images to `img/`.
3. Edit the `PROJECTS` array in `script.js`.
4. Enable GitHub Pages under **Settings → Pages**.
5. Select `main` as the deployment branch and `/ (root)` as the publishing directory.

## PROJECT CONFIGURATION

Each project is defined by the following properties:

| Property | Description |
|---|---|
| `title` | Project title |
| `type` | Category and year |
| `description` | Short project overview |
| `image` | Relative image path |
| `link` | Project URL or `#` |
| `imageId` | Archive image identifier |

Example:

```js
{
  title: "MY PROJECT",
  type: "WEB DESIGN / 2026",
  description: "A short description of the project.",
  image: "img/my-project.jpg",
  link: "https://example.com",
  imageId: "IMG_0007"
}
```

## INTERACTION

- Draggable floppy-disk access mechanism.
- Animated archive initialization.
- Randomized project sequence on each unlock.
- Horizontal carousel navigation.
- Keyboard controls and mobile swipe support.
- Responsive interface.

## DIRECTORY STRUCTURE

```text
portfolio-vault/
├── index.html
├── style.css
├── script.js
├── README.md
└── img/
    ├── project-01.jpg
    ├── project-02.jpg
    └── ...
```

## NOTES

- No frameworks, external JavaScript libraries or build tools.
- IBM Plex Mono is loaded through Google Fonts, with system monospace fallbacks.
- The access interaction is an interface experiment, not an authentication system. All repository assets remain publicly accessible.

---

**N9 / INDEPENDENT CREATIVE PRACTICE**  
© 2026 Lee Cavalcanti
---

## LIVE PREVIEW

Explore the interactive archive:

[OPEN N9 — PRIVATE ARCHIVE](https://lee-cavalcanti.github.io/portfolio-vault/)
