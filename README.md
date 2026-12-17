# Chaz Dillon: Portfolio

Static portfolio site for GitHub Pages. No build step.

## Structure

```
index.html          Page content
css/styles.css      All styles
js/main.js          Slides, carousels, toggles, role focus
assets/images/      Project images (slides/ holds the brand deck)
assets/video/       Social and motion videos
assets/docs/        Put Charles-Dillon-Resume.pdf here
.nojekyll           Tells GitHub Pages to serve files as-is
```

## Resume

Add your PDF as `assets/docs/Charles-Dillon-Resume.pdf`. The Resume buttons link to that path.

## Role-specific links

Add `?focus=` to the URL to reorder the page for a role: `web`, `product`, `brand`, or `university`.
Example: `https://YOURUSERNAME.github.io/?focus=product`

## Publish

Push to GitHub, then Settings > Pages > Deploy from a branch > `main` / root.
