import { siteConfig } from '@/config/site.mjs';

const domain = siteConfig.domain;
const clientId = siteConfig.clientId;
const portalUrls = [siteConfig.portalUrl];

export const company = {
  name: siteConfig.companyName,
  clientId,
  domain,
  phone: '+31 6 1289 2333',
  phoneLink: 'tel:+31612892333',
  whatsapp: 'https://wa.me/31612892333?text=' + encodeURIComponent('Goedendag, ik wil graag meer informatie over een lekkagerapport en de mogelijkheden voor onderzoek op locatie.'),
  email: siteConfig.publicEmail,
  leadEmail: '',
  telegramChatId: '8585622183',
  reviewUrl: '',
  portalUrl: portalUrls[0],
  portalUrls,
  address: 'Zwaanshals',
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  geo: { latitude: 51.9225, longitude: 4.4792 },
  tagline: 'Onderzoek, bevindingen en een helder lekkagerapport',
  price: '395,-',
  priceText: 'Vast tarief van €395,- excl. btw (maximaal drie uur lekdetectie, vochtmeting en technische rapportage)',
  openingHours: [
    { day: 'Maandag', hours: '08:00 - 18:00' },
    { day: 'Dinsdag', hours: '08:00 - 18:00' },
    { day: 'Woensdag', hours: '08:00 - 18:00' },
    { day: 'Donderdag', hours: '08:00 - 18:00' },
    { day: 'Vrijdag', hours: '08:00 - 18:00' },
    { day: 'Zaterdag', hours: '09:00 - 13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
} as const;

export type ReportAudience = {
  slug: string;
  name: string;
  short: string;
  icon: string;
};

export const reportAudiences: ReportAudience[] = [
  { slug: 'rapport-voor-verzekering', name: 'Rapport voor verzekering', short: 'Verzekering', icon: 'shield' },
  { slug: 'rapport-voor-vve', name: 'Rapport voor VvE', short: 'VvE', icon: 'building' },
  { slug: 'rapport-voor-huurder-verhuurder', name: 'Rapport voor huurder en verhuurder', short: 'Huurder of verhuurder', icon: 'users' },
  { slug: 'rapport-voor-vastgoedbeheer', name: 'Rapport voor vastgoedbeheer', short: 'Vastgoedbeheer', icon: 'clipboard' },
  { slug: 'rapport-voor-particulieren', name: 'Rapport voor particulieren', short: 'Particulier', icon: 'home' },
];

export type Service = {
  slug: string;
  name: string;
  icon: string;
  intro: string;
};

export const services: Service[] = reportAudiences.map((audience) => ({
  slug: audience.slug,
  name: audience.name,
  icon: audience.icon,
  intro: '',
}));

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string };

export const locations: Location[] = [
  { slug: 'rotterdam', name: 'Rotterdam', intro: 'In Rotterdam zien we uiteenlopende panden, van negentiende-eeuwse woningen tot moderne nieuwbouw aan de Maas. Lekkages verschuilen zich hier vaak in oude leidingen en platte daken.', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min' },
  { slug: 'schiedam', name: 'Schiedam', intro: 'In Schiedam wonen veel mensen in oudere rijtjeshuizen en portiekwoningen. Vocht in de spouwmuur en lekkende afvoeren komen hier regelmatig voor.', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min' },
  { slug: 'vlaardingen', name: 'Vlaardingen', intro: 'Vlaardingen kent een mix van naoorlogse woningen en nieuwbouwwijken. Wij helpen bewoners en verhuurders snel duidelijkheid te krijgen over de oorzaak van vocht.', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min' },
  { slug: 'spijkenisse', name: 'Spijkenisse', intro: 'In Spijkenisse werken we veel met eengezinswoningen en appartementen in VvE-verband. Een onafhankelijk rapport helpt bij gezamenlijke besluitvorming.', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min' },
  { slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', intro: 'In Capelle aan den IJssel staan veel woningen uit de jaren zestig en zeventig. Bij deze panden zijn de leidingen en platte daken vaak aan vervanging toe.', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min' },
  { slug: 'ridderkerk', name: 'Ridderkerk', intro: 'Ridderkerk combineert dorpse woonwijken met ruime vrijstaande woningen. Vochtproblemen in kruipruimtes en kelders vragen hier om een zorgvuldige aanpak.', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min' },
  { slug: 'barendrecht', name: 'Barendrecht', intro: 'In Barendrecht vinden we vooral gezinswoningen met tuinen en aanbouwen. Lekkages bij aansluitingen van uitbouwen en dakgoten komen hier vaak voor.', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min' },
  { slug: 'dordrecht', name: 'Dordrecht', intro: 'Dordrecht is een stad met veel historische panden en grachten. Wij kennen de uitdagingen van vochtige kelders en oude gevels in deze omgeving.', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min' },
  { slug: 'delft', name: 'Delft', intro: 'In Delft staan veel historische en monumentale panden. Wij zoeken de lekkage met respect voor het pand, zonder onnodig breekwerk.', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min' },
  { slug: 'den-haag', name: 'Den Haag', intro: 'In Den Haag lopen we van statige herenhuizen tot moderne appartementen. Lekkages in woningen met meerdere bouwlagen vragen om een nauwkeurige meting.', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min' },
  { slug: 'zoetermeer', name: 'Zoetermeer', intro: 'Zoetermeer heeft veel woonwijken uit de jaren tachtig en negentig. Bij deze woningen zien we vaak lekkages bij badkamers en vloerverwarming.', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min' },
  { slug: 'gouda', name: 'Gouda', intro: 'In Gouda combineren we historische binnenstadpanden met nieuwere wijken. Wij helpen bij zowel vochtige kelders als lekkende daken.', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min' },
  { slug: 'maassluis', name: 'Maassluis', intro: 'In Maassluis staan veel woningen dicht bij het water. Vocht door wind, regen en luchtvochtigheid is hier een veelvoorkomend probleem.', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min' },
  { slug: 'hoogvliet', name: 'Hoogvliet', intro: 'In Hoogvliet wonen veel gezinnen in naoorlogse woningen. Wij zoeken de lekkage in leidingen, daken en gevels, en leggen de bevindingen helder uit.', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min' },
  { slug: 'papendrecht', name: 'Papendrecht', intro: 'Papendrecht kent ruime woningen met tuinen en kelders. Vochtproblemen in kelders en lekkages bij dakgoten vormen hier de meeste vragen.', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min' },
];

export const benefits = [
  'Onderzoek naar de oorzaak van de lekkage',
  'Meetresultaten en zorgvuldige fotodocumentatie',
  'Helder technisch rapport met conclusie',
  'Vast tarief: €395,- excl. btw',
  'Snelle beschikbaarheid in Rotterdam en regio',
  'Persoonlijke toelichting van een specialist',
];

export const insuranceNote =
  'Of uw verzekeraar het onderzoek vergoedt, beoordeelt de verzekeraar op basis van uw polis en omstandigheden. Ons rapport helpt u die beoordeling goed te onderbouwen.';
