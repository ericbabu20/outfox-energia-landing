<div align="center">

# Outfox Energía

**Temporary landing page for Outfox Energía, Outfox Energy's brand for Spain**

[![Live site](https://img.shields.io/badge/Live-outfox--energia--spain.netlify.app-7B2FF7?style=for-the-badge&logo=netlify&logoColor=white)](https://outfox-energia-spain.netlify.app)
![Status](https://img.shields.io/badge/Status-Coming%20soon-FF6B1A?style=for-the-badge)


 

</div>

---

## About

This is a temporary "coming soon" website for **Outfox Energía**. It will stay live while the company setup and processes in Spain are being completed, then be replaced by the full website.

The page introduces the brand, explains what customers can expect, and features the Outfox fox mascot in a Spanish village scene.
<img width="1850" height="989" alt="image" src="https://github.com/user-attachments/assets/b6599bcf-d946-4f00-b078-280f1bf8815d" />


### Features

- Spanish and English versions with an ES / EN language toggle
- Hero: a house that sinks into fog and comes back in morning or night light (Mañana / Noche switch), with a small Outfox fox
- The three key benefits (Menos factura · Más control · Cero líos) are in "Nuestras promesas"
- Responsive layout for desktop, tablet and mobile

---

## Tech stack

<p align="left">
  <a href="https://react.dev" title="React"><img src="https://skillicons.dev/icons?i=react" alt="React" height="48" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" title="JavaScript"><img src="https://skillicons.dev/icons?i=js" alt="JavaScript" height="48" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" title="HTML"><img src="https://skillicons.dev/icons?i=html" alt="HTML" height="48" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS" title="CSS"><img src="https://skillicons.dev/icons?i=css" alt="CSS" height="48" /></a>
  <a href="https://www.netlify.com" title="Netlify"><img src="https://skillicons.dev/icons?i=netlify" alt="Netlify" height="48" /></a>
  <a href="https://github.com" title="GitHub"><img src="https://skillicons.dev/icons?i=github" alt="GitHub" height="48" /></a>
</p>

| | Tool | Used for |
|---|---|---|
| <img src="https://skillicons.dev/icons?i=react" width="22" /> | **React** | Front-end framework |
| <img src="https://skillicons.dev/icons?i=netlify" width="22" /> | **Netlify** | Hosting and deployment |
| <img src="https://img.shields.io/badge/-Claude%20Code-D97757?logo=claude&logoColor=white" height="22" /> | **Claude Code (Opus 5.5)** | Writing the code |
| <img src="https://img.shields.io/badge/-Claude-D97757?logo=claude&logoColor=white" height="22" /> | **Claude** | Mascot animation |
| <img src="https://img.shields.io/badge/-GPT-412991?logo=openai&logoColor=white" height="22" /> | **GPT image generator (Astra)** | Background image and fox character sheet |

---

## Credits

| Asset | Made with |
|---|---|
| 🏘️ Background image (Spanish village at dusk) | GPT image generator – Astra |
| 🦊 Fox character sheet | GPT image generator – Astra |
| ✨ Mascot animation | Claude |
| 💻 Code | Claude Code – Opus 5.5 |

---

## Getting started

```bash
# 1. Clone the repository
git clone https://github.com/<your-org>/<repo-name>.git
cd <repo-name>

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

> Check `package.json` for the exact scripts and local port.

### Build for production

```bash
npm run build
```

---

## Deployment

The site is deployed on **Netlify**:
[outfox-energia-spain.netlify.app](https://outfox-energia-spain.netlify.app)

---

## Signup prototype

An online signup journey lives at `/contratar`. It is a **prototype only**: no data is sent or stored anywhere, every external service is mocked, the prices are illustrative, and nothing on the live coming-soon page links to it.

### How to open it

- It only opens from an address ending in `?preview=1`. Anyone else who types `/contratar` is sent to the home page.
- The easy way in: open the home page with `?preview=1` (locally `http://localhost:4181/?preview=1`, using the port `npm run dev` prints) and press **Elegir tarifa** on any tariff card.
- Directly: `/contratar?preview=1`. English: add `&lang=en`, or use the ES / EN toggle.
- To open it to everyone (no `?preview=1` needed), set `access: "url"` in `src/config/signup.js`.
- Every screen shows the banner "Prototipo · precios ilustrativos · no se envía ningún dato", and the page asks search engines not to index it.

### The journey

Five steps (the progress bar names them, with "Unos 5 minutos" beside it), then a welcome screen. The fox sits at the top of each step as a small guide with one friendly line (on phones it becomes a small round picture beside the step title).

1. **Tu casa** – three ways to identify the home: *Subir mi factura* (a 2 second "Leyendo tu factura…", then sample data is filled in), *Tengo mi CUPS* (validated, then a mock look-up shows the distributor, the access tariff 2.0TD and the current power) or *Buscar por dirección* (mock look-up). Then the bono social question: if the answer is yes, a clear warning says switching loses it, with "Quiero mantener mi bono social" (a polite exit screen) and "Entiendo y quiero continuar".
2. **Tu precio** – the tariffs from `src/config/tariffs.ts`, personalised with the power and usage from step 1 (usage comes from the bill, or the customer picks Bajo / Medio / Alto). The all-in price per month comes first, then the price per kWh and per kW and day. If the contracted power looks high for the usage, the screen suggests a lower one and shows an estimated yearly saving.
3. **Tus datos** – DNI / NIE / passport (format and check letter), name, surnames (the second is optional), date of birth (18+), mobile, email, and "¿Eres el titular del contrato actual?" (if not, we explain the change of holder happens at the same time).
4. **Pago** – direct debit (IBAN checked, "Soy titular de la cuenta", the SEPA mandate text with an accept box) or bank transfer.
5. **Revisa y firma** – a summary card per section, each with "Editar". The customer has to open the "Documento resumen" and scroll to the end before the consent boxes switch on. Four are required (18+, privacy, general terms and tariff conditions, the 14-day withdrawal right) and two are optional and never pre-ticked (start within the 14 days, marketing). Signing is a mock 6-digit SMS code.
6. **¡Bienvenido!** – the fox celebrates, a fake contract number, and a tracker: Contrato firmado → Solicitud a tu distribuidora → Empiezas con Outfox → Tu primera factura, with "Te avisamos por email y SMS en cada paso" and "Nunca te llamaremos para venderte".

Principles built in: the price comes before personal details; no countdowns, no pre-ticked boxes and no extras; unusual words (CUPS, potencia, periodos P1 y P2, distribuidora, tarifa de acceso, bono social, titular, mandato SEPA) have a small "i" button that explains them in plain words; every screen (including errors and documents) is in Spanish and English; each step checks its fields before Continue, with an error summary at the top and an error under each field; focus moves to the step heading on every step. The form is kept in memory only (React state): reloading starts again, and nothing is written to localStorage, sessionStorage or cookies.

For the SMS signing step, the prototype accepts one code, `123456`, which is shown on screen.

### Where to change things

| What | File |
|---|---|
| Prices, tariffs, usage levels, tax rates | `src/config/tariffs.ts` |
| Access, delays, demo SMS code, power limits, typical power per usage, SEPA creditor ID | `src/config/signup.js` |
| All wording (ES and EN), including the Documento resumen, consents and the "i" explanations | `src/lib/i18n/signup.js` |
| Company details used in the documents | `src/config/legal.js` |
| Screens (one file per step) and components | `src/features/signup/` |
| Mocked services | `src/mocks/` |

Commercial can change prices in `tariffs.ts` and Legal can change wording in `signup.js` without touching any component.

### What is mocked

Everything lives in `src/mocks/` and makes no network calls:

- **Bill reading** (`billReader.js`): the chosen file is ignored; after 2 seconds, sample data is filled in.
- **CUPS look-up** (`cupsLookup.js`): the distributor and power are made up from the CUPS digits. The CUPS format and control letters are validated for real.
- **Address look-up** (`addressLookup.js`): a made-up supply (valid-looking CUPS, distributor and power) built from the postcode.
- **SMS signing** (`smsSigning.js`): no SMS is sent; only `123456` is accepted.
- **Contract number** (`contract.js`): a fake `OUT-PROTO-######`.
- **Power advice** (`powerAdvice.js` with `typicalPowerKwByUsage` in `src/config/signup.js`): a simple rule of thumb, not a real load study.

### Tests

`npm test` runs the unit tests: the validation helpers (DNI and NIE check letters, CUPS, IBAN, postcode, mobile phone, dates, power), the power advice and the mocks.

### Screenshots

`docs/signup-screenshots/` has every step at 1440 px (`desktop`), 375 px (`mobile`), 1024 px (`laptop`) and 768 px (`tablet`) in Spanish, plus the main steps in English (`desktop-en`, `mobile-en`). The desktop and mobile folders also show the error states, the bono social warning and exit, the tooltip, the summary document and the CUPS and address ways in.

### Needed before it can go live

- A real CUPS look-up (distributor / SIPS data) replacing `src/mocks/cupsLookup.js` and `src/mocks/addressLookup.js`.
- A document-reading service for bills replacing `src/mocks/billReader.js`.
- An SMS signing provider replacing `src/mocks/smsSigning.js`, plus a real contract-number service.
- The real SEPA creditor ID (`sepaCreditorId` in `src/config/signup.js`).
- The Spanish legal entity details confirmed in `src/config/legal.js` (including the contact details marked "pendientes de Legal").
- Legal-approved wording for the Documento resumen, the general terms, each tariff's particular conditions and the consent texts (`docs` and `review` in `src/lib/i18n/signup.js`).
- Real tariffs and prices from Commercial, and confirmed typical powers per usage.
- A decision on who receives the signed data and where it is stored, and a server to receive the signup (the prototype has none), with the privacy policy updated to cover it.

---

## Project status

🚧 **Temporary site.** This page will be replaced by the full Outfox Energía website once the company setup in Spain is complete.

---

## Home page (brand spec, the current one)

`/` is the Spanish home page and `/en` the English one. It follows the brand spec: dark "aubergine night" look, Outfox purple buttons, lilac and mint highlights, DM Sans headings, Inter text.

- Code: `src/features/brand/`. `BrandHome.jsx` is the page (header, hero, tariffs, chart, steps, "why Outfox", FAQ, call to action, footer), `BrandChat.jsx` the round fox button and its contact panel, `hooks.js` the small behaviours (loading the stylesheet and page title, the fox's speech bubble, fade-up on scroll).
- Look: `src/features/brand/site.css` is the brand's own stylesheet, **unchanged**. Change colours and sizes there (they are the `--purple`, `--lilac`, ... variables at the top). It is only loaded while this page is open, so it cannot change the sign-up or legal pages.
- Words: all in `src/features/brand/copy.js` (Spanish and English side by side).
- Images and fonts: `public/assets/` (wordmark, fox, fox head, favicon, DM Sans / Inter / JetBrains Mono).
- Links that point to pages that do not exist yet (customer area, complaints, cookies, terms, ...) are shown but do nothing; they are marked with the dashed outline while developing. Fill them in `linkFor` in `BrandHome.jsx`.
- The quote form and the tariff buttons open the sign-up prototype (`/contratar?preview=1`), as before.
- The earlier home page (fog hero and the glow hero prototype) is kept at `/classic`.

## Home page, editorial layout (a style to compare)

`/editorial` (Spanish) and `/en/editorial` (English) show the same page in a different style, taken from the "Orvante" editorial brief: a light hero with a huge wide title and the fox as the figure, a black bar, a statement whose words fill from grey to white as you scroll, and a bordered panel of stat cards. The Outfox colours (night, purple, lilac, mint, a lilac-grey paper), words, quote form, tariffs, FAQ and chat are the same as on `/`.

- Code: `src/features/brand/EditorialHome.jsx` (the page), `editorial.u.css` (the look), `editorialCopy.js` (the few extra words), `editorialHooks.js` (scroll fill, counters, fox drift). The sections below the panel are shared with `/` (`LowerSections` in `BrandHome.jsx`).
- Sizes in `editorial.u.css` are written in `u`: 1u is 1/1440 of the window width on desktop (at most 1.333px) and 1/390 on a phone. `vite.config.js` turns `57u` into `calc(57 * var(--u))`, so only files named `*.u.css` can use it.
- Fonts: Archivo (wide) for the title and labels (`@fontsource-variable/archivo`), Inter Tight for everything else.
- Numbers in the panel (6 reasons, 13:00) come from the existing copy; no invented statistics. The example price chart is the same example data as on `/`.
- To make it the main page, point the `/` route in `src/App.jsx` at `EditorialHome`.

## Home page, video layout (a style to compare)

`/video` (Spanish) and `/en/video` (English) show the same page with a full-screen video hero: a glass bar, a heading that types in letter by letter, the text and buttons fading in at the bottom, and the quote form in a glass card on the right. Black, white and grey only (no purple). The words, links and quote form are the same as on `/`.

- Code: `src/features/brand/VideoHome.jsx` (the page, `FadeIn` and `AnimatedHeading` are in the same file) and `video.css` (the look, including the `.liquid-glass` class).
- The video plays from the address at the top of `VideoHome.jsx` (`VIDEO_URL`), with nothing on top of it. Visitors who asked their system for less motion get a still picture.
- Inter is the self-hosted font that the brand pages already load (no Google Fonts request, so no visitor data goes to Google).
- The sections under the hero are shared with `/` and only recoloured in `video.css`. The footer logo image still has its purple "fox".
- To make it the main page, point the `/` route in `src/App.jsx` at `VideoHome`.

## Home page, glow layout (a style to compare)

`/glow` (Spanish) and `/en/glow` (English) show the same page in a scroll-driven layout, in the Outfox brand (logo, wording, fonts, purple and mint):

1. A white hero with a soft lilac bowl of light hanging from the top edge, a floating white pill bar, the headline, the intro text, the "Calcula tu precio" button and a 4 x 2 grid of facts (the four figures and the four "trust" lines already in `copy.js`).
2. Scroll down: the bowl widens until the whole screen is lilac, and the statement ("Creemos que la mejor energía es la que se entiende...") appears letter by letter. When it is 40% shown, the price button pops into the bar.
3. A dark panel slides up with the headline "Hecho para que entiendas lo que pagas", the first reason to choose Outfox, the postcode form (same fields and same address as before) and a photo.
4. Under that: the usual tariffs, chart, steps, reasons, FAQ, call to action and footer, on white.

- Code: `src/features/brand/GlowHome.jsx` (the page and the scroll effect: the glow is drawn in a tiny 96 x 60 canvas that the browser stretches) and `glow.css` (the look; every class starts with `gx`).
- The bowl colours (`BOWL_CORE`, `BOWL_RIM`) and the letter colours are at the top of `GlowHome.jsx`.
- Photo: `public/media/home-aerial.jpg` is an example picture (generated), not a photo of a real place or customer. Replace the file to change it (portrait, about 2:3).
- The dark logo `public/assets/logo-wordmark-dark.png` is the normal wordmark with the white parts made aubergine, so the purple "o" is kept on white.
- No external files are loaded (the fonts are the self-hosted ones). With "reduce motion" on, the glow does not move and the letters are not animated on load.
- To make it the main page, point the `/` and `/en` routes in `src/App.jsx` at `GlowHome`.

## Earlier home page, at /classic

### Hero (morning / night scene)

- Code: `src/features/hero/` (`Hero.jsx` markup, `hero.css` styling, `useHeroScene.js` the switch animation, `fogShader.js` the WebGL fog).
- Images: `public/media/scene/*.webp` (a sky, a ground and a house cut-out for each of morning and night). Replace a file with the same name to change the picture.
- Words: headline, status and caption in `src/lib/i18n/messages.js`; toggle labels ("Mañana" / "Noche", "Precio claro" / "Sin sorpresas") and picture descriptions in `src/lib/i18n/landing.js` (`hero`).
- Switch timing: constants `SINK`, `RISE`, `DEPTH` at the top of `useHeroScene.js`.
- With "reduce motion" turned on in the system, or without WebGL, the switch is instant (no fog).
- Screenshots: `docs/landing-screenshots/*hero*`.

## Landing page (below the hero)

- Copy (Spanish default, English): `src/lib/i18n/landing.js`. The hero keeps its headline copy in `src/lib/i18n/messages.js`.
- Tariff prices (illustrative): `src/config/tariffs.ts`. Names and descriptions: `src/lib/i18n/tariffs.js`.
- Support email and phone (placeholders): `src/config/contact.js`.
- Footer links (placeholders): `src/config/footerLinks.js`. A link with an empty `href` is shown but does nothing yet.
- The "Elegir tarifa" buttons only link to `/contratar` when the address has `?preview=1`. Without it they say "Próximamente".
- Screenshots: `docs/landing-screenshots/`.

<div align="center">

© 2026 Outfox Energía. All rights reserved.

</div>


## Spain launch home page (light and dark)

The hero keeps its night-scene look and the fox mascot. Everything below the hero uses the "Halden" style: white page, a sky-blue bowl-shaped glow that follows the scroll (`BowlGlow.jsx`), a pinned statement that appears letter by letter (`Statement.jsx`, `RevealText.jsx`, scroll maths in `scrollModel.js`), a dark navy split section for the promises (`Promises.jsx`), hairline columns, navy panels, and Inter Tight text. Buttons are navy pills with a cyan dot that turns into an arrow on hover (`dotArrowSx` in `ui.jsx`; the hero buttons get the same detail in `hero.css`). Everything is shown at once when the visitor has "reduce motion" switched on.

**Second hero (prototype).** Add `?hero=halden` to the address, or press "glow" in the DEV bar at the bottom-left (press "night" to go back), to swap the house-scene hero for a second hero: a floating pill header (language switch, outlined "My account" pill, solid purple "See tariffs" pill) and two columns inside the same container as the header. On the left are the headline (letter reveal, "Clear" in Outfox Purple #7100F1), the sub-headline, the postcode quick quote, the trust line and a "See tariffs" link. On the right is the family photo with the fox over its corner. The four promises sit in their own row of cards underneath, on a soft lavender gradient with the brand circles that fades out at the bottom. On a phone it stacks: text, quick quote, photo, then the promises in a 2 x 2 grid (`HaldenHero.jsx`, `halden.css`). Its copy is `haldenHero` in `src/lib/i18n/landing.js`. Everything below the hero is the same in both versions. The DEV bar is only shown while developing, so the published site always uses the default hero unless the address has `?hero=halden`.

- **Colours live in ONE file:** `src/styles/tokens.js`. It has a `dark` and a `light` theme with the same keys. Never type a colour in a component: use `tk.<name>`. `npm test` checks that both themes define every token and that text colours pass the AA contrast ratio (4.5:1).
- **Switching theme:** add `?theme=light` or `?theme=dark` to the address (home page only; legal and signup pages are always dark). The default is `defaultTheme` in `tokens.js` (now `light`; `dark` is the same design on navy). Nothing is stored in the browser. While developing, the small bar at the bottom-left also switches the theme.
- **Placeholders:** every unconfirmed item is marked in code with `ph("note")` (`src/lib/dev.js`). In `npm run dev` these show a dashed orange outline and a tooltip, and the dev bar counts them. In the published site (`npm run build`) they add nothing.
- **Where things live:** sections are in `src/features/landing/`, the hero in `src/features/hero/`, copy (Spanish and English) in `src/lib/i18n/landing.js`, switches in `src/config/launch.js` (`signupLive`, `appAvailableInSpain`, `waitlistLive`), phone and email in `src/config/contact.js`, reviews in `src/config/reviews.js`, self-service links in `src/config/selfService.js`, footer links in `src/config/footerLinks.js`, company details in `src/config/legal.js`.
- **"Recomendada para ti":** chosen by fit for the usage level (`recommendedFor` in `src/config/tariffs.ts`, rule in `src/lib/recommend.js`), not by lowest price.
