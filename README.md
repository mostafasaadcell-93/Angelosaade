# Angelo Saade | Investment Advisor

Website for **Angelo Saade** (Instagram: angelosaade.realtor), investment advisor with JC Investments, Georgia and Dubai.
Static site, no build step: open `index.html` or deploy the folder as it is (Vercel: framework "Other", no build command).

Pages: Home, Projects, a page per project, About, Contact. English first, Arabic one tap away.

## Projects

| Project | Where | Terms shown | Source |
|---|---|---|---|
| Solana Grand Residences | Tsikhisdziri, Adjara | From 10% down, 48 to 60 months interest-free | The Solana Development brochure and the renders Angelo sent |
| Opus Signature | Batumi | From $75,000, 10% down, 40 months | His Instagram posts |
| Corall Seaside Resort | Black Sea coast | $84,000, 25% down ($21,000), 5 years | His Instagram posts |

The Solana page has the full brochure content: 21 images in three groups, five unit layouts (furnished and with dimensions),
the floor layout with its views, location times, the yacht transfer, the white frame finish list, technical advantages,
the developer's figures, and the brochure as a download (`assets/docs/solana-grand-residences-brochure.pdf`, a lighter copy of the PDF).

## What the site does

- **Payment plan calculator** on each project page: pick a price and it shows the down payment and the monthly payment,
  then sends the numbers to Angelo on WhatsApp. Solana offers 48 or 60 months.
- **"Start with your budget" form** on the home page: budget and country, sent on WhatsApp.
- **Book a consultation** on every page, sent on WhatsApp.
- Saved projects, a map, a gallery with a full-screen viewer, and floor plans.

## Before it goes live

- **Add his WhatsApp number.** Put it in `AS_CONTACT` in `assets/js/data.js` (the file explains how).
  Until then the WhatsApp buttons open WhatsApp with the message ready, without a recipient.
- **Solana has no prices in the brochure.** Its calculator starts at an example price of $100,000 and says so.
  Give a real starting price and set `plan.price` in `data.js` to show it instead.
- **The calculator is an estimate**: the rest of the price split equally over the plan, with no interest.
  That matches the Solana brochure. Confirm it for Opus Signature and Corall.
- $84,000 is treated as the Corall starting price because 25% of it is the posted $21,000.
- Map pins are approximate. Corall has no pin because its post only says "Black Sea".
- The Solana "Location" times are copied from the brochure, which does not say whether they are by car.
- The "AS" monogram stands in for a logo, and there is no portrait of Angelo yet. Send either and they go in.
- Once the site has its own address, add it to the page head (`og:url` and a canonical link) for sharing previews.

## Editing

- `assets/js/data.js` images, projects, payment plans and contact details. Add a project by copying one and changing its fields.
- `assets/js/i18n.js` the Arabic dictionary. New English text needs a line there.
- `index.html` the pages. `assets/css/site.css` the design. `assets/js/site.js` the engine.
