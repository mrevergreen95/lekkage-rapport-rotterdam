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
  address: '',
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  geo: { latitude: 51.9225, longitude: 4.4792 },
  tagline: 'Professionele lekdetectie in Rotterdam met technische rapportage',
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

export type ServiceCategory = { slug: string; name: string; icon: string };

export const serviceCategories: ServiceCategory[] = [
  { slug: 'water-vocht', name: 'Waterlekkages & Vochtproblemen', icon: 'droplet' },
  { slug: 'dak-gevel', name: 'Dak & Gevel Lekkages', icon: 'home' },
  { slug: 'leidingen-gas', name: 'Leidingen, Gas & Installaties', icon: 'wrench' },
  { slug: 'speciaal', name: 'Speciale Diensten & Advies', icon: 'clipboard' },
  { slug: 'rapportage', name: 'Rapportage & Schadeonderzoek', icon: 'fileText' },
];

export type Service = {
  slug: string;
  name: string;
  icon: string;
  category: string;
  intro: string;
};

export const services: Service[] = [
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Een waterlekkage verschijnt zelden op de plek van het lek. Water volgt leidingtracés, vloerconstructies en spouwkanten en komt pas boven als het nergens anders heen kan. Wij zoeken de bron met thermografie, akoestische meting en een drukproef, zodat het herstel op feiten rust.' },
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Elke douche is een belastingtest: stoom, temperatuur en kitnaden die uitdrogen. Wij testen leidingen, douchebak en afvoer in gescheiden delen, zodat duidelijk wordt of het persleiding, afdichting of afvoer is die het water doorlaat.' },
  { slug: 'kelders-zwembaden', name: 'Kelders & Zwembaden', icon: 'waves', category: 'water-vocht', intro: 'Bij een kelder gaat het om het onderscheid tussen opstijgend vocht, doorgaand regenwater en een leidinglek. Bij een zwembad om het onderscheid tussen een lek en verdamping. Wij meten beide situaties uit, met meetwaarden waarop herstel kan worden gebaseerd.' },
  { slug: 'spouwmuurlekkage', name: 'Spouwmuurlekkage', icon: 'layers', category: 'water-vocht', intro: 'Vochtplekken die na regen verschijnen, vooral rond ramen of op de windgevel, wijzen vaak op een spouw die het water niet meer afvoert. Thermografie en vochtmeting benoemen het instroompunt, in plaats van alleen de plek waar het vocht uitkomt.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', category: 'water-vocht', intro: 'Een vlek, schimmelrand of bollende afwerking is het einde van een route, niet het begin. Wij volgen het water terug naar het punt waar het de constructie binnenging, en leggen dat vast met meetwaarden in het rapport.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', category: 'dak-gevel', intro: 'Het druppelpunt en het instroompunt liggen op een dak vaak meters uit elkaar. Wij volgen de waterweg van dakvlak en aansluitingen tot het plafond, met thermografie en vochtmeting, zodat de dakdekker op de juiste zone werkt.' },
  { slug: 'daken-glaskoepels', name: 'Daken & Glaskoepels', icon: 'sparkles', category: 'dak-gevel', intro: 'Glaskoepels lekken op de randen, niet in het glas: profielaansluitingen, hoekverbindingen en de opstand zijn de kwetsbare zones. Wij onderzoeken ze één voor één en onderscheiden instroom van condensatie.' },
  { slug: 'bitumen-dakinspectie', name: 'Bitumen Dakinspectie', icon: 'layers', category: 'dak-gevel', intro: 'Bitumen veroudert onzichtbaar: de top kan er goed uitzien terwijl de isolatie eronder al vocht bevat. Ons inspectierapport deelt het dak op in herstelbare en te vervangen zones, met de meetwaarden die dat onderbouwen.' },
  { slug: 'pvc-dakinspectie', name: 'PVC Dakinspectie', icon: 'search', category: 'dak-gevel', intro: 'Bij PVC-dakbedekking faalt de las, niet het vlak. Thermografie maakt het vocht onder het membraan zichtbaar zonder het te openen, zodat duidelijk wordt welke las of doorvoering het herstel nodig heeft.' },
  { slug: 'balkon-dakgoten', name: 'Balkon & Dakgoten', icon: 'droplet', category: 'dak-gevel', intro: 'Een verstopte of verkeerd aangesloten goot laat water langs de gevel lopen, naar een plek die met de goot weinig te maken lijkt te hebben. Wij volgen die route van boven naar beneden en benoemen waar de instroom zit.' },
  { slug: 'kozijnen-gevel', name: 'Kozijnen & Gevel', icon: 'building', category: 'dak-gevel', intro: 'De overgang van kozijn naar muur is de klassieke zwakke plek van de gevel, en het vocht eronder is van buitenaf niet te zien. Wij meten de hele aansluiting, van afdichting tot binnenblad, zodat herstel niet opnieuw op de verkeerde zone wordt uitgevoerd.' },
  { slug: 'muren-voegen', name: 'Muren & Voegen', icon: 'layout', category: 'dak-gevel', intro: 'Verweerde of uitgebroede voegen laten regenwater toe dat zich pas meters verderop aan het plafond meldt. Wij onderzoeken het voegwerk en het binnenblad samen, en onderscheiden lokaal voegherstel van een gevelbreed verouderingsproces.' },
  { slug: 'schoorsteeninspectie', name: 'Schoorsteeninspectie', icon: 'flame', category: 'dak-gevel', intro: 'De schoorsteen vangt meer weer dan de rest van het dak, en de lekkage speelt daarom vaak tussen dakdekker en installateur in. Wij doorlopen de zones van kruin tot dakvoet en benoemen welke de instroom toelaat.' },
  { slug: 'vensters-deuren', name: 'Vensters & Deuren', icon: 'eye', category: 'dak-gevel', intro: 'Tocht, kou en vocht bij ramen en deuren komen vaak van dezelfde aansluiting. Wij onderzoeken afdichtingen, drempels en ventilatie per zone, en benoemen of afstelling, afdichtingsherstel of ventilatie de oplossing is.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', category: 'leidingen-gas', intro: 'Ruikt u gas: open ramen, vermijd vuur en schakelaars, verlaat de ruimte en bel direct 112. Daarna kan ons onderzoek het eigen leidingtracé achter de meter in kaart brengen en het verliespunt lokaliseren zonder breekwerk.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'droplet', category: 'leidingen-gas', intro: 'Een waterleiding staat permanent onder druk; een microscopische koppelfout werkt daardoor dag en nacht. Gescheiden drukproeven en akoestische meting lokaliseren het verliespunt, zodat de loodgieter één koppeling vervangt in plaats van een traject.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', category: 'leidingen-gas', intro: 'Een vloerverwarming lekt zacht en sluipend: een cv-druk die steeds zakt, een vloerzone die niet meer opwarmt. Wij vergelijken het verwarmde vlak met het leidingpatroon, testen het circuit gescheiden en lokaliseren het verliespunt.' },
  { slug: 'sifons-afvoerleidingen', name: 'Sifons & Afvoerleidingen', icon: 'wrench', category: 'leidingen-gas', intro: 'Afvoer lekt niet onder druk maar op de overgangen: sifons, verbindingen en afvoerputjes. Ons onderzoek werkt met een gebruikssimulatie in plaats van druk, en onderscheidt een afvoerlek van een persleidinglek en van condens.' },
  { slug: 'vloerleidingwerk-inspectie', name: 'Vloerleidingwerk Inspectie', icon: 'search', category: 'leidingen-gas', intro: 'Onder de vloer komen alle systemen bij elkaar op de smalste plek van de woning. Wij testen elk systeem apart, van water- tot verwarmingscircuit en afvoeren, en benoemen welk systeem op welke plek het schadebeeld veroorzaakt.' },
  { slug: 'ontstopping-service', name: 'Ontstopping Service', icon: 'wrench', category: 'leidingen-gas', intro: 'Een verstopping is een symptoom, niet de diagnose. Wij ontstoppen met de methode die past bij de afvoer, en brengen het traject in kaart als het patroon naar een verzakte leiding of verloren helling wijst.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', category: 'speciaal', intro: 'Een erkend rapport met bevindingen, meetresultaten en advies, bruikbaar voor uw verzekeraar of een aannemer.' },
  { slug: 'second-opinion-lekkage', name: 'Second Opinion Lekkage', icon: 'eye', category: 'speciaal', intro: 'Twijfel over een gestelde diagnose is gezond, zeker bij een kostbaar herstel. Wij toetsen de eerdere bevinding met eigen metingen, zoeken actief naar alternatieve oorzaken en leveren een rapport dat beide uitkomsten aankan.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie (Thermografisch)', icon: 'wind', category: 'speciaal', intro: 'Waar warmte ontsnapt, condenseert vaak ook vocht. Thermografie van binnen en buiten maakt de verliespunten zichtbaar, en het rapport rangschikt de zones naar impact zodat de eerste investering daar gaat waar de meting de grootste winst laat zien.' },
  { slug: 'technisch-hersteladvies', name: 'Technisch Hersteladvies', icon: 'file', category: 'speciaal', intro: 'De lekkage is gevonden, nu begint de keuze: volledig vernieuwen of lokaal herstellen, en in welke volgorde. Ons advies zet de herstelopties naast de meetgegevens, met de voor- en nadelen per zone en de juiste volgorde van werkzaamheden.' },
  { slug: 'rapport-voor-verzekering', name: 'Rapport voor verzekering', icon: 'shieldCheck', category: 'rapportage', intro: 'Waterschade melden? Onderbouw uw claim met een technisch lekkagerapport met meetresultaten en fotodocumentatie.' },
  { slug: 'rapport-voor-vve', name: 'Rapport voor VvE', icon: 'building', category: 'rapportage', intro: 'Lekkage in een appartementengebouw? Een objectief rapport brengt gemeenschappelijke leidingen en privégedeelten in kaart.' },
  { slug: 'rapport-voor-huurder-verhuurder', name: 'Rapport voor huurder en verhuurder', icon: 'users', category: 'rapportage', intro: 'Vocht in een huurwoning? Een technisch rapport geeft huurder en verhuurder dezelfde feiten over oorzaak en omvang.' },
  { slug: 'rapport-voor-vastgoedbeheer', name: 'Rapport voor vastgoedbeheer', icon: 'folder', category: 'rapportage', intro: 'Meerdere woningen of panden beheren? Dossiervorming met vaste meetmethode en vergelijkbare rapporten per locatie.' },
  { slug: 'rapport-voor-particulieren', name: 'Rapport voor particulieren', icon: 'home', category: 'rapportage', intro: 'Duidelijkheid in uw eigen dossier: het onderzoeksrapport legt bevindingen, meetresultaten en hersteladvies vast.' },
];

export const specializations = [
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', desc: 'Lekkende douche, kraan of vloer? Wij vinden de bron zonder de tegels te slopen.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', desc: 'Druppels op zolder of een nat plafond? Wij traceren het lek op het dak en in het pand.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', desc: 'Koude plekken of een dalende cv-druk? Wij vinden lekkages in de verwarming en de vloer.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', desc: 'Vermoedt u gaslucht? Bel direct 112. Daarna meten wij waar het gas ontsnapt.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', desc: 'Een onderbouwd rapport met meetresultaten en advies, bruikbaar voor uw verzekeraar.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie', icon: 'wind', desc: 'Thermografische inspectie die warmteverlies en tocht zichtbaar maakt.' },
];

export type ReportAudience = {
  slug: string;
  name: string;
  short: string;
  icon: string;
};

export const reportAudiences: ReportAudience[] = [
  { slug: 'rapport-voor-verzekering', name: 'Rapport voor verzekering', short: 'Verzekering', icon: 'shieldCheck' },
  { slug: 'rapport-voor-vve', name: 'Rapport voor VvE', short: 'VvE', icon: 'building' },
  { slug: 'rapport-voor-huurder-verhuurder', name: 'Rapport voor huurder en verhuurder', short: 'Huurder of verhuurder', icon: 'users' },
  { slug: 'rapport-voor-vastgoedbeheer', name: 'Rapport voor vastgoedbeheer', short: 'Vastgoedbeheer', icon: 'folder' },
  { slug: 'rapport-voor-particulieren', name: 'Rapport voor particulieren', short: 'Particulier', icon: 'home' },
];

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string };

export const locations: Location[] = [
  { slug: 'rotterdam', name: 'Rotterdam', intro: 'In Rotterdam zien we uiteenlopende panden, van negentiende-eeuwse woningen tot moderne nieuwbouw aan de Maas. Lekkages verschuilen zich hier vaak in oude leidingen en platte daken.', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min' },
  { slug: 'schiedam', name: 'Schiedam', intro: 'Schiedam draait om smalle, diepe huizen met gevels die aan de windzijde veel regen vangen en achtergevels die traag drogen. Wij volgen het water van de gevelzone naar het binnenblad en benoemen waar de instroom zit.', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min' },
  { slug: 'vlaardingen', name: 'Vlaardingen', intro: 'Vlaardingen strekt zich uit van oudere havenwijken tot nieuwbouw aan het water, met condensatie als vaste uitdaging bij het onderscheid met een echte lekkage. Wij meten dat onderscheid uit en benoemen welke bron de bevindingen ondersteunt.', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min' },
  { slug: 'spijkenisse', name: 'Spijkenisse', intro: 'Spijkenisse draait om naoorlogse woonwijken en flats met gedeelde schachten, waar de vraag "van wie is de lekkage" vaak belangrijker is dan "waar lekt het". Ons rapport beantwoordt beide met meetwaarden, ook in VvE-verband.', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min' },
  { slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', intro: 'In Capelle aan den IJssel bepalen woningen uit de jaren zestig, platte dakgedeelten boven uitbouwen en flats aan het water het lekkagebeeld. De meting wijst uit of de bron in het dak, de aansluiting of het leidingwerk zit.', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min' },
  { slug: 'ridderkerk', name: 'Ridderkerk', intro: 'Ridderkerk telt ruime woningen met kruipruimtes en kelders waar vocht lang onopgemerkt blijft, en grote daken met goten die hun eigen route naar binnen vinden. Wij onderzoeken van onderaf en van buitenaf, en onderscheiden de broncategorieën.', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min' },
  { slug: 'barendrecht', name: 'Barendrecht', intro: 'Barendrecht telt veel gezinswoningen met uitbouwen, waar de aansluiting op de hoofdwoning de klassieke zwakke plek is. Wij brengen aansluitzone, dakrand en afvoer in één beeld en benoemen welke zone het water toelaat.', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min' },
  { slug: 'dordrecht', name: 'Dordrecht', intro: 'Dordrecht ligt waar drie rivieren samenkomen: hoge grondwaterstand, vochtige lucht en oude kelders die hun vocht traag prijsgeven. Wij meten op momenten waarop het verschil tussen bronnen zichtbaar is, met respect voor oudere materialen.', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min' },
  { slug: 'delft', name: 'Delft', intro: 'Delft combineert historische panden met leidingwerk van verschillende verbouwtijden, wat de vraag "welk systeem uit welke periode lekt" oproept. Wij testen elk circuit gescheiden en leggen het werkelijke tracé vast.', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min' },
  { slug: 'den-haag', name: 'Den Haag', intro: 'Van herenhuizen tot flats aan zee: in Den Haag kan water in een pand met meerdere bouwlagen een lange route afleggen. Wij meten per verdieping en per leiding, zodat de bron niet op de verkeerde bouwlaag wordt gezocht.', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min' },
  { slug: 'zoetermeer', name: 'Zoetermeer', intro: 'Zoetermeer bouwde massaal in de jaren tachtig en negentig, de periode van vloerverwarming en natte cellen die nu aan onderhoud toe is. Wij behandelen badkamer en verwarmingscircuit als gescheiden sporen en benoemen welk spoor de bron is.', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min' },
  { slug: 'gouda', name: 'Gouda', intro: 'Gouda brengt historische binnenstadpanden en nieuwere wijken samen op korte afstand, en beide werelden vragen een eigen onderzoeksmethode. Wij stellen de meting af op het pand dat wij ter plaatse aantreffen.', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min' },
  { slug: 'maassluis', name: 'Maassluis', intro: 'Maassluis ligt open aan het water, waar wind en vochtigheid het onderscheid tussen instroom en condensatie belangrijker maken dan gemiddeld. Wij nemen het weer bewust mee als meetvariabele en benoemen wat de metingen aangeven.', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min' },
  { slug: 'hoogvliet', name: 'Hoogvliet', intro: 'Hoogvliet is grotendeels naoorlogs, met leidingwerk dat door decennia van renovaties is verlegd en onvindbaar is geworden. Wij leggen het werkelijke tracé vast en benoemen welke zone het schadebeeld veroorzaakt.', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min' },
  { slug: 'papendrecht', name: 'Papendrecht', intro: 'Papendrecht telt ruime woningen waar vocht de tijd krijgt: onder ruime vloeren, in kelders en langs lange afvoerroutes. Wij volgen de volledige route van goot en dakrand tot kelder, en benoemen waar de bron zit.', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min' },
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
