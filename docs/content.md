# Content and data

How Helyos writes and how its facts are stored. This page exists because the old site had the same fact written five ways. One source, one format.

## Voice

- **Calm and concrete.** Say what happens and when: "Администратор перезвонит и подтвердит время." Not "Мы заботимся о вас как никто другой".
- **The patient goes first.** Lead with what they get (diagnosis, operation, recovery), not with how modern the clinic is.
- **No fear and no hype.** Urgent copy is direct ("Острая боль или травма? Звоните 7-103") but never alarming. Don't use superlatives like "лучшие врачи города" unless the clinic can prove them.
- **Use «» quotes:** центр «Гелиос». Write ranges with an en dash (08:00 – 20:00, 3–4 часа) and use the em dash sparingly in body text.
- **Language.** One language per page. The Russian site is fully Russian and the Ukrainian site fully Ukrainian. Mixing them (a Ukrainian heading on a Russian page) is a defect. Landings may be Ukrainian-only.
- **Medical claims** follow the clinic's protocols. Don't invent figures, results or prices. If a fact is missing, leave a visible placeholder like [ЦЕНА] and ask.

## Names and labels

- **Clinic name:** Центр хирургии и реабилитации «Гелиос» in full, «Гелиос» after that. Latin "Helyos" appears only in the logo, the domain and English text.
- **Service names** in titles and cards have no city: "Лабиопластика". The city ("в Днепре") goes only in the SEO title and meta.
- **Doctors:** Фамилия Имя Отчество, then a role line ("Хирург высшей категории. Онкохирург"), then "Опыт работы N лет" as a badge.
- **Buttons:** verb first. "Записаться на приём" is the primary action everywhere; also "Записаться к врачу", "Позвонить 7-103", "Все врачи →".

## Fixed facts (single source)

Store these once (settings in the CMS, or a constants file) and never retype them on a page.

| Fact | Value (Dec 2026) |
| --- | --- |
| Contact centre, Dnipro | +38 (067) 000 01 50 · +38 (095) 000 01 50 |
| Samar | +38 (067) 000 01 57 |
| Ambulance | 7-103 |
| Email | helioscentr@gmail.com |
| Inpatient hospital | вул. Ламана, 17, Днепр: круглосуточно |
| Legal entity | ООО «СКАЙ-ВИННЕР», ЕГРПОУ 39336307 |

The contact page of the live site also shows 067 479 14 70, 067 479 13 34 and 050 394 54 62. The clinic must confirm which set is current before launch.

## Formats

- **Phones:** `+38 (067) 000 01 50` on screen, `tel:+380670000150` in the link. This one format is used everywhere.
- **Prices:** `900 грн`, `от 4 650 грн`, `бесплатно`. Show a sale price with the old price struck through after it.
- **Dates:** `19 декабря 2024`; in lists `19.12.2024`.
- **Hours:** `пн–пт: 07:30 – 19:00`, one line per day group.
- **Addresses:** `г. Днепр, ул. Ламана, 17`: city, street type, name, number.

## Content model

Every page is built from linked records, not copied text:

- **Направление** (direction): name, intro, hero image, list of services.
- **Услуга** (service): name, hero lead, key facts (2–4), body (rich text), steps, FAQ (question/answer pairs), price items, doctors, branches, related services.
- **Врач** (doctor): name, photo, role, experience, facts (специальность, категория, стаж), education, directions treated, reviews.
- **Филиал** (branch): name, address, phones, hours, parking note, photos, available directions.
- **Цена** (price item): name, price, patient type (adult or child), city, linked service.
- **Статья** (article): title, cover, author (a doctor), reviewer, dates, reading time, body.
- **Отзыв** (review): name, date, text, linked doctor or service.

Related services, doctors on a service page and branch lists are links between records. They are never typed by hand.
