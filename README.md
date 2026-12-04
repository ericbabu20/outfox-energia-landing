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

## Hero (morning / night scene)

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
