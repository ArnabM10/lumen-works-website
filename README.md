# Lumen Works Website

A responsive 4-page company website made with HTML, CSS and JavaScript. It was built as an assignment for [course/subject name].

- Live site: https://arnabm10.github.io/lumen-works-website/
- Repo: https://github.com/ArnabM10/lumen-works-website

## Pages
- **Home** (`index.html`): hero section, features, call to action
- **About** (`about.html`): company story, values, team
- **Services** (`services.html`): grid of six service cards
- **Contact** (`contact.html`): contact form with validation

All four pages share the same navigation bar and footer.

## What's in it
- Hamburger menu on mobile (closes with the Esc key)
- Active page highlighted in the navbar
- Layout that adapts to mobile, tablet and desktop
- Contact form that checks required fields and email format and shows error messages under each field
- No frameworks or libraries, only one CSS file and one JS file

## Folder structure
```
index.html
about.html
services.html
contact.html
favicon.svg
css/styles.css
js/main.js
```

## How to run
Download or clone the repo and open `index.html` in a browser.

```bash
git clone https://github.com/ArnabM10/lumen-works-website.git
```

## Deployment
The site is hosted on **GitHub Pages** (Settings > Pages > deploy from the `main` branch, root folder). It also works unchanged on Netlify or Vercel, since there is no build command and every path is relative.

## Design decisions
- **Design tokens.** Colours, spacing, type scale and radius are CSS custom properties in `:root`, so a rebrand means editing one block.
- **Mobile-first CSS.** Base styles target phones, and `min-width` media queries add layout at larger sizes.
- **Fluid layouts.** Card grids use `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`, and headings use `clamp()`, so the layout adapts without many breakpoints.
- **No external requests.** System font stack, inline SVG icons and illustrations, and one CSS file and one JS file keep pages fast.
- **Progressive enhancement.** The mobile menu only collapses once JavaScript adds the `js` class, so the links stay reachable if JS fails.
- **Repeated header and footer.** They are duplicated in each page so the site works with no tooling. A static site generator or includes would be the next step for a larger site.

## Responsiveness
| Width | Behaviour |
|---|---|
| Below 640px | Single column, hamburger menu, stacked hero |
| 640px to 899px | Two-column hero, card grids fit 2 to 3 columns |
| 900px and up | Inline navigation, two-column contact layout |

`overflow-x: hidden` is deliberately not used, so any overflow bug shows up during testing instead of being hidden.

## Accessibility
- Skip link and semantic landmarks (`header`, `nav`, `main`, `footer`)
- `aria-current="page"` on the active link
- Hamburger button uses `aria-expanded` and `aria-controls`; **Esc** closes the menu and returns focus to the button
- Visible `:focus-visible` rings and 44px touch targets
- Form fields use `aria-describedby` and `aria-invalid` for inline errors
- Form feedback uses a `role="status"` live region
- Contrast-conscious palette (WCAG AA) and `prefers-reduced-motion` support

## Author
Arnab Manna