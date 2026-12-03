# Page templates

Every Helyos page is one of these templates, assembled from the components. Header and footer are shared: header at the top (126px, sticky), footer at the bottom. The callback band comes just before the footer on every page except legal pages.

## Home

1. **Hero:** display h1, lead, two buttons, a stats row (3 000+ операций · 10 лет · 24/7 · 125 000+ пациентов) and a 3-photo collage on the right.
2. **Emergency band:** 7-103.
3. **Quick cards:** 24/7 care (emergency style), family doctor declaration, promotion.
4. **Directions:** a 4-column hairline grid of 12 direction cards.
5. **About:** text with a photo beside it.
6. **Doctors:** 8 cards.
7. **Reviews:** 6 cards.
8. **Branches:** a hairline grid of 6.
9. **Insurance:** partner logos.
10. **Blog:** 3 article cards.
11. **SEO text:** collapsed in a `<details>`.

## Direction (category) page

Page hero with photo, emergency band, prose with sticky sidebar, service link grid ("Услуги направления"), FAQ, callback.

## Service page (template)

Page hero with an eyebrow (the direction), h1, lead and photo, then:

1. Emergency band.
2. Prose with sidebar: about, indications, how it goes.
3. Prices.
4. Doctors.
5. Consultation steps, as FAQ or numbered.
6. Branches.
7. Related services.
8. FAQ.
9. Callback.

Sections without data are left out, never shown empty.

## Doctor page (template)

Hero on `surface-tint`: a 420px portrait (4:5 crop from the top) on the left, then eyebrow (role), h1 name, experience badge, a facts table (Специальность, Специализация, Стаж), and the book and phone buttons. After the hero comes prose with a sidebar (booking card and "Направления лечения" links), then reviews about the doctor and the callback band.

## Article page (template)

Hero with eyebrow "Блог · статья врача", h1, author and reviewer links, dates and reading time, and the cover image at 8:5. Then prose with a sidebar (booking card and a table of contents from the h2s), a 4-card "Читайте также" row, and the callback band.

## List pages

- **Doctors:** chip filters by specialty, a search field and a 4-column grid.
- **Blog:** a 3-column grid of article cards.
- **Prices:** sidebar filters (direction, city, sections, search) beside grouped price rows. Data comes from the price records.
- **Branches:** address chips and a branch card per office (photo, contacts and a collapsible list of directions).

## Legal page

A simple hero (no image), prose with a sidebar listing the other legal documents, and no callback band.

## Landing (single page, e.g. urgent surgery)

A standalone page with its own header (logo, anchor nav to the page's sections, call button) and footer. The hero uses the ambulance band pattern: the ambulance photo on `ambulance-blue`, a white headline, a white primary button and a `call-orange` phone button, plus a stats strip underneath. The rest of the page reuses the same components.
