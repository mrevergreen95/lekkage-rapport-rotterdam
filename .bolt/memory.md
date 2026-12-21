# Project: Lekkage Rapport Rotterdam

## Identiteit
- **Bedrijfsnaam:** Lekkage Rapport Rotterdam (servicenaam van de website)
- **Productiedomein:** https://www.lekkage-rapport-rotterdam.nl
- **Client ID:** lekkage-rapport-rotterdam
- **Publiek contactadres:** info@lekkage-rapport-rotterdam.nl (online contactformulier via ContactMessageModal)
- **Telefoon / WhatsApp:** +31 6 1289 2333 (bestaand nummer, behouden)
- **Centraal dashboard:** https://lekdetectie.leadswebdashagency.nl/api/leads
- **Webhook / lead router:** https://webdash-lead-router.little-king-94cc.workers.dev
- **Telegram chat id:** 8585622183
- **E-mailnotificaties:** uitgeschakeld (`email_notifications_enabled: false`, `ontvanger_email: ''`)
- **Uitvoerende organisatie en operationele gegevens (adres, openingstijden):** behouden vanuit de oorspronkelijke opdrachtgever.

## Positionering
Technisch expertisebureau voor lekdetectie, schadeonderzoek en professionele lekkagerapportage in Rotterdam en omgeving. Doelgroepen: verzekering, VvE, huurders/verhuurders, vastgoedbeheer en particulieren. Communicatie in professioneel, toegankelijk Nederlands (u en uw).

## Huisstijl
- Kleuren: Deep Petrol #103C40, Dark Petrol #092D30, Emerald #08785E (primair, hover #066149), Soft Mint #E6F3ED, Paper White #F8FAF7, Charcoal #172C30, Secondary Text #526568, Border #DCE6E2.
- Typografie: Source Serif 4 (headings, font-serif), Inter (body, font-sans).
- Designtokens in tailwind.config.mjs en src/styles/globals.css (doc-sheet, doc-number, eyebrow, print-stijlen).
- Logo en favicon: document + waterdruppel beeldmerk (Logo.astro, public/favicon.svg), varianten voor lichte/donkere achtergronden.
- OG-social preview: public/images/og-preview.svg.

## Centrale configuratie
- `src/config/site.mjs`: domain, clientId, companyName, publicEmail, portalUrl(s).
- `src/lib/data.ts`: company, services (= 5 rapportdoelgroepen), locations (15 plaatsen), benefits, insuranceNote. Alle componenten importeren vanuit hier.

## Routes / informatiearchitectuur
- `/` homepage: hero met rapportintake, rapportonderdelen (interactief), voor wie, werkwijze-tijdlijn, onderzoeksmethoden (FLUKE TiS55+), kosten (€395,- excl. btw), verzekering, voorbereidingschecklist (interactief, afdrukbaar), werkgebied, FAQ (10 items + FAQPage schema), kennisbank, afsluitende CTA.
- `/voorbeeldrapport`: interactieve rapportviewer met 8 genummerde secties, fictieve situatie (vochtplek plafond onder badkamer), inhoudsopgave, meettabellen, printweergave, aanduiding "Fictief voorbeeld – uitsluitend ter illustratie".
- `/werkwijze`, `/kosten`, `/werkgebied` (centrale regionale pagina met alle 15 plaatsen), `/over-ons`, `/contact`, `/blog`, `/review`, `/privacy`, `/algemene-voorwaarden`.
- `/diensten/[slug]`: 5 doelgroepenpagina's gegenereerd uit `reportAudiences` met content uit `src/lib/content/services/index.ts` (unieke content per doelgroep: praktijksituatie, methoden, checklist, rapportonderdelen, FAQ's, voorgeselecteerde rapportintake).
- Geen `/locaties/[slug]` meer: regionale content gebundeld op `/werkgebied`.

## Rapportintake (LeadForm.astro)
- 4 stappen: Doel van het rapport (6 antwoordkaarten, auto-advance) → Huidige situatie (toelichting bij bekende bron) → Schadelocatie (extra veld bij "Andere locatie") → Contactgegevens (naam, telefoon, postcode, woonplaats, straat+huisnummer, optioneel e-mail + omschrijving + foto, privacy).
- Doelgroepvoorselectie via `preselect` prop op dienstenpagina's (zichtbaar wijzigbaar via terugknop).
- leadType: `intake`. Antwoorden in `answers` met labels: Doel van het rapport, Huidige situatie, Schadelocatie, Aanvullende toelichting.
- Succesweergave met overzicht van de drie keuzes, WhatsApp-bevestiging (data-wa-direct), bellen en nieuwe aanvraag.

## Leadverwerking (src/lib/lead.ts)
- Gedeelde `sendLead()`-functie, één Worker-POST per aanvraagpoging met dezelfde lead_id bij retry binnen dezelfde aanvraag.
- Vaste payloadvelden: lead_id, submitted_at, lead_type, client_id, bedrijfsnaam, ontvanger_email (leeg), email_notifications_enabled (false), telegram_chat_id, portal_url, portal_urls, bron_site, site_domain, source_url, antwoorden, fotos, fax_number (honeypot).
- bron_site / site_domain: window.location.hostname; source_url: window.location.href.
- Contactopslag via src/lib/contact-storage.ts, fotocompressie via src/lib/photo.ts (canvas, max 1200px, JPEG 0.75).

## Contactcomponenten
- ContactMessageModal: titel "Stuur ons een bericht", velden naam/telefoon/bericht, CTA "Bericht versturen", leadType `contact_bericht`. Geopend via `[data-contact-message]`.
- WhatsAppModal: intercept `a[href*="wa.me"]` en `.btn-whatsapp` (behalve data-wa-direct), leadType `whatsapp`. Standaard WhatsApp-tekst: "Goedendag, ik wil graag meer informatie over een lekkagerapport en de mogelijkheden voor onderzoek op locatie."
- MobileCallBar en ChatWidget in de nieuwe huisstijl.

## SEO
- Homepage: title "Lekkagerapport Rotterdam | Onderzoek & Rapportage", primair zoekwoord "Lekkagerapport Rotterdam".
- Unieke title, description, keywords en self-referencing canonical per pagina (dynamisch via Astro.url).
- Structured data: LocalBusiness + FAQPage op homepage, voorbeeldrapport en dienstenpagina's; Service op dienstenpagina's; BlogPosting + BreadcrumbList op blogartikelen.
- Dynamische sitemap.xml (alle statische routes, 5 dienstenpagina's, blogartikelen) en robots.txt vanuit siteConfig.domain.

## Kennisbank
- 3 artikelen in src/content/blog: fotos-waterschade-vastleggen, vochtmeting-lekkagerapport-uitleg, voorlopige-conclusie-lekonderzoek.
- Categorieën: Schaderapportage, Verzekering, Onderzoeksmethoden, VvE en vastgoed, Praktische voorbereiding.
- Content Collection met schema: title, seoTitle, description, category, pubDate, heroImage, heroAlt. Nieuwe .md-bestanden worden automatisch /blog/[slug], /blog, /blog.json en sitemap.xml.
