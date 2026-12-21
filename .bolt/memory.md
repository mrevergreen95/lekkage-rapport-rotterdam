# Project Memory — Lekkage Opsporen Rotterdam

## Centrale websiteconfiguratie

- Alle websitegebonden identificatiegegevens lopen via `src/config/site.mjs`:
  - domain: https://www.lekkage-opsporen-rotterdam.nl
  - clientId: lekkage-opsporen-rotterdam
  - companyName: Lekkage Opsporen Rotterdam
  - publicEmail: info@lekkage-opsporen-rotterdam.nl
  - portalUrl/portalUrls: https://lekdetectie.leadswebdashagency.nl/api/leads
- `astro.config.mjs` importeert `siteConfig` voor de `site`-property.
- `src/lib/data.ts` importeert `siteConfig` voor domain, clientId, portalUrl(s) en publicEmail.
- Bij duplicatie van dit project alleen `src/config/site.mjs` aanpassen; alle SEO-bestanden volgen automatisch.

## Dynamische domeininstellingen en SEO

- Dynamische canonical-generator in `Layout.astro`:
  `const canonical = new URL(Astro.url.pathname, Astro.site || Astro.url).href;`
  Iedere pagina krijgt een self-referencing canonical met het productiedomein.
- Open Graph URL, og:image en Twitter Card image worden afgeleid van `company.domain` (uit siteConfig).
- Schema.org LocalBusiness (@id, url, image), BreadcrumbList-URL's en BlogPosting-URL's gebruiken het domein uit de centrale configuratie.
- Sitemap: `src/pages/sitemap.xml.ts` bouwt alle URL's vanuit `company.domain` (uit siteConfig).
- Robots.txt: dynamisch via `src/pages/robots.txt.ts`, verwijst naar `${siteConfig.domain}/sitemap.xml`. Er is geen statisch `public/robots.txt` meer — slechts één actieve bron.
- Geen historische domeinverwijzingen (lekkage-rapport-rotterdam.nl) meer in de codebase; gecontreld tijdens build.

## Centrale dashboardbestemming en leadherkenning

- Alle aanvraagtypen (intake, whatsapp, contact, contact_bericht) worden ingediend via `sendLead()` in `src/lib/lead.ts` naar de bestaande Cloudflare Worker (`company.webhook`).
- Centrale dashboardbestemming: https://lekdetectie.leadswebdashagency.nl/api/leads (portalUrl en portalUrls).
- Iedere payload bevat `bron_site: window.location.hostname` en `site_domain: window.location.hostname`, zodat iedere lead in het dashboard herleidbaar is naar het oorspronkelijke domein.
- `source_url: window.location.href` blijft behouden voor de exacte pagina.

## E-mailnotificaties

- E-mailnotificaties zijn uitgeschakeld voor deze website:
  - `company.leadEmail: ''`
  - Payloadveld `email_notifications_enabled: false`
  - Payloadveld `ontvanger_email: ''` (via leadEmail)
- Telegram-notificatie en dashboardregistratie blijven actief (bestaande Cloudflare Worker-integratie).

## Interne berichtensysteem (ContactMessageModal)

- Herbruikbare component: `src/components/ContactMessageModal.astro`, globaal gemonteerd in `Layout.astro` (naast WhatsAppModal).
- Alle publieke e-mailcontactmomenten (header, footer, contactpagina) zijn knoppen met `data-contact-message="true"` die de popup openen in plaats van een mailto-link.
- Zichtbaar contactadres in de UI: info@lekkage-opsporen-rotterdam.nl, gepresenteerd als "Stuur een bericht via onze website".
- Primaire CTA-label: "Stuur een bericht".
- Formulier: naam (verplicht, autocomplete name), telefoon (verplicht, NL-validatie via isValidDutchPhone), bericht (verplichte textarea, 4 regels).
- leadType: `contact_bericht`; fields: naam, telefoon, omschrijving; answers: Contactmethode = 'Bericht via website', Gewenste opvolging = 'Telefonisch contact'; photos: [].
- Prefill van naam en telefoon via bestaande `contact-storage.ts` (localStorage-key `lekkage-contact`).
- Succesbeeld (alleen na geslaagde webhookresponse): groen geanimeerd vinkje, knoppen "Sluiten" en "Direct bellen" (company.phoneLink).
- Foutafhandeling: gegevens blijven behouden, duidelijke foutmelding met telefoonnummer, dubbele verzending geblokkeerd via isSubmitting-state.
- Toegankelijkheid: focus trap, Escape-sluiting, achtergrondklik sluit, body-scroll geblokkeerd tijdens gebruik, prefers-reduced-motion gerespecteerd.

## Behouden architectuur

- Interactieve woningconfigurator met alle hotspots, leadformulierstappen, WhatsApp-popup en berichtopbouw, spoedfunctionaliteit, telefoonknoppen, fotouploads met client-side compressie.
- Alle 24 diensten, 15 locaties en de blogarchitectuur blijven ongewijzigd; build levert 47 pagina's.
- Cloudflare Worker-endpoint en Telegram-configuratie ongewijzigd.
