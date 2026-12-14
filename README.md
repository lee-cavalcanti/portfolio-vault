# N9 — Private Archive

A small interactive portfolio gallery built with plain HTML, CSS and JavaScript. Ready for GitHub Pages.

## Setup

1. Upload `index.html`, `style.css`, `script.js` and the `img` folder to your GitHub repository.
2. Add your project images inside `img/`.
3. Open `script.js` and edit the `PROJECTS` array.
4. Enable GitHub Pages in **Settings → Pages** and select your deployment branch.

## Add your work

Each item in `PROJECTS` has these fields:

- `title`: project name
- `type`: category and year
- `description`: short description
- `image`: image path inside the repository
- `link`: URL to the live project or case study; use `"#"` to hide the link
- `imageId`: small image identifier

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

The order is shuffled every time the visitor unlocks the archive. Navigation loops through the randomized selection.

## Notes

- No build step, framework, package manager or backend required.
- The floppy can be dragged into the drive. The **[ INSERT DISK ]** button is an accessible alternative.
- Keyboard: Enter to unlock, left/right arrows to navigate, Escape to lock.
- Use optimized JPG, PNG or WebP images. Keep filenames simple and match capitalization exactly.
- Google Fonts is used for IBM Plex Mono; the page falls back to a system monospace font if it cannot load.
- This is a visual access interaction, not password protection. Project files and image URLs remain publicly accessible on GitHub Pages.
