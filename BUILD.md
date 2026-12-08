# Outfox Energía website: current build

This document describes what the website is today: the pages, how they are built, how to run it, and what is still a placeholder. It is a snapshot for the team. The README has the short introduction; this file has the detail.

- **Status:** pre-launch. The site is not yet a live sales channel. Contract buttons open a prototype signup that sends nothing.
- **Language:** Spanish (default) and English, with a language switch on every page.
- **Branch:** `brand-spec-home` (not yet merged into `main`).

---

## 1. Pages (routes)

Defined in `src/App.jsx`.

| Address | What it is | Status |
|---|---|---|
| `/` | Spanish home page ("brand" layout). Also accepts `?lang=en`. | Main page |
| `/en` | English home page (brand layout) | Main page |
| `/glow`, `/en/glow` | Scroll-driven home: glowing white hero, statement that reveals letter by letter, dark split panel with photo and price form | Newest design, to compare |
| `/video`, `/en/video` | Home with a full-screen background video and a glass navbar | To compare |
| `/editorial`, `/en/editorial` | Home in an editorial (magazine) layout | To compare |
| `/classic` | The earlier fog-and-house hero page (Halden look), kept until the team decides | Old |
| `/contratar` | Signup journey (price, details, payment, review). Prototype only: nothing is sent | Prototype |
| `/es/privacidad`, `/en/privacy` | Privacy policy | Legal |
| `/es/aviso-legal`, `/en/legal-notice` | Legal notice | Legal |
| any other address | Redirects to `/` | — |

The three home-page styles all show the same words and the same links. They differ only in look and motion. Pick one for `/` by changing the route in `src/App.jsx`.

---

## 2. What each home page contains

Shared content (from `src/features/brand/copy.js`, English and Spanish):

1. **Navbar:** Tariffs, How it works, FAQs, Contact, language switch, "My account", and a "Get your price" button.
2. **Hero:** headline "Fairly priced energy. No hassle.", intro text, "Coming soon to Spain" tag, a postcode form (electricity, gas or both), and four trust points (€0 to switch, no supply interruptions, we tell your old supplier, 14 days to change your mind).
3. **Tariffs:** two cards. *Fox Indexed* (market price, no contract length, €0.012/kWh fee) and *Fox Fixed* (one price for 12 months). A footnote gives a typical household, and a notice says the prices are provisional.
4. **Price chart:** example hourly wholesale prices, with the three cheapest hours highlighted. Labelled as example data.
5. **How it works:** three steps: get your price, sign up online, we do the rest.
6. **Why Outfox:** six reasons (transparent pricing, electricity and gas together, real help, solar export, online account, UK experience) and six example portraits.
7. **FAQ:** four questions, opened and closed in the page.
8. **Call to action:** "What would you pay with Outfox?"
9. **Footer:** links, legal line, and the MITECO registration (marked pending).
10. **Chat launcher:** a fox button in the corner opening a panel with contact details. It does not yet connect to a live chat.

The `/glow` page also has a hero photo (family), a statement section, and a dark panel with a photo of a village and the postcode form.

---

## 3. Tech stack

From `package.json`:

| Part | Version | Used for |
|---|---|---|
| React | 19 | User interface |
| Vite | 8 | Development server and build |
| react-router | 7 | Page addresses |
| MUI (Material UI) | 9 | Components on the signup and older pages |
| Emotion | 11 | Styling for MUI |
| Fonts | self-hosted | Inter, DM Sans, JetBrains Mono (in `public/assets/fonts`), Archivo and Inter Tight (npm packages) |

Fonts and photos are served from the site itself, so visitors' data is not sent to Google Fonts. The one exception is the background video on `/video`, which loads from an external address (`VIDEO_URL`).

Special build step: a small Vite plugin in `vite.config.js` lets the editorial stylesheet (`*.u.css`) write sizes in a unit called `u`. A second guard in the same file blocks publishing the legal notice until its details are complete.

---

## 4. Project structure

```
src/
  App.jsx                  Routes (the list in section 1)
  main.jsx                 Starts the app
  theme.js                 MUI theme (used by signup and legal pages)
  config/                  Switches and facts that go on the site (see section 6)
  features/
    brand/                 Home pages in the brand layout
      BrandHome.jsx        "/" and "/en" home page, and the sections shared by all versions
      GlowHome.jsx         "/glow" home page (scroll effects)
      VideoHome.jsx        "/video" home page
      EditorialHome.jsx    "/editorial" home page
      BrandChat.jsx        Chat launcher panel
      copy.js              All brand wording (ES and EN)
      editorialCopy.js     Extra wording for the editorial page
      hooks.js             Adds the page's styles, title and meta tags
      site.css             Main brand look (dark)
      light.css            White theme, applied on top of the brand look
      glow.css / video.css / editorial.u.css   Looks of the three variants
    hero/                  Old fog-and-house hero (used by /classic)
    landing/               Components of the old /classic page
    signup/                Signup prototype (/contratar): steps, validation, tests
  lib/                     Helpers: routes, formats, pricing, recommendation, i18n messages
  mocks/                   Fake services for the prototype (address, CUPS, bill reader, SMS signing)
  styles/                  Shared colour and spacing tokens
  pages/                   /classic page and legal pages
public/
  assets/                  Logo (two versions), fox images, favicon, fonts
  media/                   Photos and hero videos (see section 7)
  _redirects               Hosting rule
```

---

## 5. Running, testing and building

Requirements: Node.js (the project was run on Node 22). Commands are run in the project folder.

```bash
npm install        # install packages (once, or after changes to package.json)
npm run dev        # start the local site at http://localhost:4181
npm run build      # build the production files into dist/
npm run preview    # serve the built files at http://localhost:4182
npm test           # run the automated tests (signup validation, pricing, mocks, tokens, recommendation)
```

---

## 6. Switches and placeholders to confirm before launch

Set in `src/config/`:

| Setting | File | Current value | Meaning |
|---|---|---|---|
| `signupLive` | `launch.js` | `true` | Contract buttons open the prototype signup. `false` shows a "Próximamente" button. |
| `appAvailableInSpain` | `launch.js` | `false` | The app is not yet in the Spanish stores. |
| `waitlistLive` | `launch.js` | `false` | The waitlist form does not yet save emails. |
| `launchWindowEs` / `launchWindowEn` | `launch.js` | empty | The launch date is not set. |
| Company name | `legal.js`, brand copy | EV-Parking S.L. | Legal entity shown in the footer. |
| MITECO registration | `copy.js` | "pending" | Registration number not yet issued. |
| Contact email | `brand/BrandHome.jsx` | `hola@outfoxenergia.es` | Placeholder address. |
| Phone | `brand/BrandHome.jsx` | none | No phone number yet. |
| Example data | `copy.js`, `public/media/people/` | example | Prices, the price chart, and the six portraits are examples, not real customers or real prices. |
| Hero photo and village photo | `public/media/` | example / generated | Replace with real photos before launch. |

The prototype signup (`/contratar`) is **not connected to any service**: addresses, CUPS, the bill reader and SMS signing are all fake, and nothing is stored or sent.

---

## 7. Media

| File | Used on | Notes |
|---|---|---|
| `public/media/hero-family.jpg` | `/glow` | Family photo in the hero corner |
| `public/media/home-aerial.jpg` | `/glow` | Example aerial village photo (generated) |
| `public/media/people/person-1…6.jpg` | `/`, `/en`, `/video`, `/editorial` | Example portraits (generated) |
| `public/media/family-living-room.jpg` | `/editorial`, `/classic` | Family photo |
| `public/media/hero_desktop_*.mp4 / .webm`, `hero_mobile_*.mp4 / .webm` | `/classic` | Hero video for the old fog page (`HeroBackground.jsx`) |
| `public/media/scene/*.webp` | `/classic` | Morning and night scenes for the fog hero |
| `public/media/outfox-panoramic-background-no-fox.png` | `/contratar` | Background of the signup page |
| `public/media/logo.svg` | `/contratar`, legal pages | Logo on the dark pages |
| `public/assets/logo-wordmark.png` | Navbars and footer on the dark pages | White wordmark with purple "o" |
| `public/assets/logo-wordmark-dark.png` | White pages (`/glow`, `/video`, `/editorial`, `/`) | Dark wordmark with purple "o" kept |
| `public/assets/fox-*.webp`, `public/media/fox-*`, `outfox-fox-detail-transparent.png` | Fox mascot | Used by the chat and the old pages |

The `/video` page plays its background video from an external address (set as `VIDEO_URL` in `src/features/brand/VideoHome.jsx`), not from `public/media`.

---

## 8. Deployment

- The live site was hosted on **Netlify** (the README badge points to a Netlify address). The `public/_redirects` file handles the addresses for Netlify.
- The code is on GitHub: `https://github.com/ericbabu20/outfox-energia-landing`.
- The latest home-page work is on the branch `brand-spec-home` (commit `1cca879`). `main` is still at `62736be`.
- Before going live: confirm the items in section 6, replace the example photos and data, and check the legal pages.

---

## 9. Known limits

- No backend: no signup, waitlist, contact form or chat stores anything.
- The three home-page styles are kept side by side for comparison. Only one should remain once the team has chosen.
- The white theme is applied to the brand pages. The signup and legal pages still use the dark theme.
- Phone layout of the `/glow` page has no menu button: the links are hidden below 820px.
- The `/classic` page and its files are kept as history and can be removed later.
