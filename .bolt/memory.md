# Projectgeheugen: Lekkage Rapport Rotterdam

## Vaste projectregels

1. **Blueprint:** dit project is een restauratie van commit `6ffb7d1731584d4aa74073deae226a5a4d21` van `mrevergreen95/lekkage-rapport-rotterdam` (oorspronkelijk `6ffb7d1731584d4aa74073deae226a5a4dcb9d21`). Originele structuur: woningconfigurator (LeadForm), 24 technische diensten in 4 categorieën, 5 rapportpagina's, 15 locatiepagina's, 14 homepage-secties.
2. **Merkidentiteit:** petrol/donkergroen (`#103C40` primary, `#08785E` accent) — NOOIT het oude `#0B2447` of oranje `#FF7B00` terugbrengen. Bedrijfsnaam uit `siteConfig.companyName` via `src/config/site.mjs`.
3. **Header:** géén telefoon-/belknop in de header (desktop én mobiel). De gebruiker heeft deze expliciet laten verwijderen; niet herintroduceren.
4. **Navigatie:** Home, Diensten (dropdown, 5 categorieën), Werkgebied (dropdown, 15 plaatsen + overzicht), Voorbeeldrapport, Kosten, Kennisbank, Contact. Footer met diensten- en locatielinks.
5. **Woningconfigurator:** `src/components/LeadForm.astro` — exact 10 hotspotposities (Dak 32/14, Cv-ketel 69/20, Slaapkamer 20/42, Muur 52/47, Badkamer 82/42, Plafond 53/59, Woonkamer 20/64, Keuken 79/68, Vloer 46/78, Kruipruimte 58/88), volledige houseZones-polygonen, 4 stappen. Geometrie/flow niet wijzigen; alleen merkkleuren en CTA-teksten.
6. **Leadverwerking:** gedeelde `sendLead` in `src/lib/lead.ts`, `leadType: 'intake'`, één `ontvanger_email`-definitie (leeg, via `company.leadEmail`), e-mailnotificaties uit (`email_notifications_enabled: false`), zelfde lead_id bij retry (sessionLeadId).
7. **Tarief:** vast tarief €395,- excl. btw — nooit andere bedragen of "vanaf"-prijzen.
8. **Verzekeringsclaims:** nooit claimen dat een rapport "erkend" is of "door verzekeraars geaccepteerd" wordt. Gebruik "technisch lekkagerapport"; vergoeding beoordeelt de verzekeraar op basis van de polis (`insuranceNote`).
9. **Gaslek-content:** alleen officiële veiligheidsinstructies (bel 112, verlaat de woning); nooit eigen diagnose of meetpromises bij gas.
10. **Apparatuur:** FLUKE TiS55+ (thermografie) genoemd als voorbeeld van specialistische meetapparatuur; geen andere merkclaims.
11. **Blog:** kennisbank met pure typografische artikelen (geen zware hero-afbeeldingen). Bestaand: 3 artikelen + `lekdetectie-zonder-breekwerk` (meetapparatuur → rapportverwerking).
12. **Behouden componenten:** contactpopup (ContactMessageModal), WhatsApp-modal, ChatWidget, MobileCallBar, voorbeeldrapportviewer, checklist, kostenpagina, dynamische canonical (`new URL(Astro.url.pathname, Astro.site || Astro.url)`).
13. **SEO per pagina:** unieke title/description; homepage-title "Lekdetectie Rotterdam | Lekkage Opsporen met Rapport"; locatiepagina's `Lekdetectie {plaats} | Lekkage Rapport Rotterdam`; structured data LocalBusiness, FAQPage, Service, BlogPosting, BreadcrumbList.
14. **Sitemap:** alle routes opnemen — statische pagina's, 29 diensten, 15 locaties, alle blogartikelen (~60 URL's).

## Omgeving

- Geen git beschikbaar; herstelpunt staat als bestandskopie in `.restore-point/`, originele bestanden als referentie in `.orig-ref/`.
- Verificatie via `npm run build` (58–60 pagina's); geen `astro check` (vereist interactieve installatie).
