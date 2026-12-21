import type { PageContent } from '@/lib/content/types';

export type ServicePageContent = PageContent & {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  intro: string;
  praktijk: { title: string; paragraphs: string[] };
  methoden: string[];
  checklist: string[];
  rapportOnderdelen: string[];
};

type AudienceKey =
  | 'rapport-voor-verzekering'
  | 'rapport-voor-vve'
  | 'rapport-voor-huurder-verhuurder'
  | 'rapport-voor-vastgoedbeheer'
  | 'rapport-voor-particulieren';

export const reportPages = {
  'rapport-voor-verzekering': {
    metaTitle: 'Lekkagerapport verzekering Rotterdam | Direct aanvragen',
    metaDescription:
      'Waterschade melden bij uw verzekeraar? Onderbouw uw claim met een technisch lekkagerapport in Rotterdam. Vraag vandaag nog een onderzoek aan.',
    keywords:
      'lekkage rapport verzekering, waterschade rapport, schaderapport lekkage, lekkage onderzoek verzekering, lekkagerapport Rotterdam',
    h1: 'Lekkagerapport voor uw verzekering',
    intro:
      'Bij waterschade wil uw verzekeraar weten wat er is gebeurd en waar het water vandaan kwam. Een technisch lekkagerapport legt de oorzaak vast met metingen en fotodocumentatie, zodat uw melding goed onderbouwd is.',
    praktijk: {
      title: 'Een praktijksituatie',
      paragraphs: [
        'Een bewoner in Rotterdam-West ontdekte na een weekend weg een uitgegroeide vochtplek in het plafond van de woonkamer. De verzekeraar vroeg om onderbouwing van de oorzaak voordat de schadebeoordeling kon starten. Na een lekonderzoek van ruim twee uur lag er een rapport met meetresultaten, fotodocumentatie en een technisch bevestigde oorzaak: een lekkage in de afvoer van de badkamer erboven.',
        'Het rapport maakte de schade melding compleet. De verzekeraar kon de beoordeling starten op basis van geobjectiveerde bevindingen, in plaats van een vermoeden van de bewoner. Dat verkortte de afhandeling en voorkwam discussie over de oorzaak.',
      ],
    },
    methoden: ['Vochtmeting', 'Thermografisch onderzoek (FLUKE TiS55+)', 'Endoscopische inspectie', 'Visuele inspectie'],
    checklist: [
      "Foto's van de schade bij ontdekking en in de weken erna",
      'De datum waarop u de schade voor het eerst zag',
      'Uw polisnummer en de polisvoorwaarden',
      'Correspondentie met uw verzekeraar of tussenpersoon',
      'Eerdere reparaties in de omgeving van de schade',
    ],
    rapportOnderdelen: ['Situatie en schadebeeld', 'Onderzoeksmethoden', 'Meetresultaten', 'Fotodocumentatie', 'Oorzaakanalyse', 'Conclusie en hersteladvies'],
    sections: [
      {
        title: 'Waterschade melden: wat een schadebehandelaar kan opvragen',
        paragraphs: [
          'Wanneer u waterschade meldt, kan de schadebehandelaar u vragen om te onderbouwen wat er is gebeurd. Denk aan wanneer de schade is ontstaan, hoe de schade eruitziet en waar het water vandaan kwam. Dat laatste is voor een leek vaak het lastigst: vocht in het plafond zegt weinig over de bron.',
          'Een technisch lekkagerapport beantwoordt die vragen op basis van onderzoek in plaats van aannames. Het rapport beschrijft het schadebeeld, de gebruikte onderzoeksmethoden en de meetresultaten, en formuleert een conclusie over de vermoedelijke of bevestigde oorzaak.',
        ],
        bullets: [
          'Vastlegging van het schadebeeld met datum en omvang',
          'Onderbouwing van de gebruikte onderzoeksmethoden',
          'Meetresultaten in overzichtelijke tabellen',
          'Conclusie met onderscheid tussen waarneming, vermoeden en bevestigde oorzaak',
        ],
      },
      {
        title: 'Documentatie verzamelen vóór het onderzoek',
        paragraphs: [
          'Hoe beter u de situatie documenteert, hoe sterker uw dossier. Begin met foto\'s: van de vochtplek, de omgeving en de ruimte erboven of ernaast. Noteer de datum waarop u de schade voor het eerst zag en houd bij hoe de plek zich daarna ontwikkelde.',
          'Verzamel ook de administratie die bij de situatie hoort: eerdere reparaties, facturen van installatiewerk, correspondentie met uw verhuurder of VvE, en uw polisvoorwaarden. Deze documenten helpen ons bij het onderzoek en helpen u bij de afhandeling met uw verzekeraar.',
        ],
        bullets: [
          'Foto\'s met datum van eerste constatering',
          'Overzicht van eerdere reparaties en aanpassingen',
          'Correspondentie met betrokken partijen',
          'Polisvoorwaarden met dekkingsinformatie',
        ],
      },
      {
        title: 'Beoordeling door de verzekeraar: uw rol en die van de verzekeraar',
        paragraphs: [
          'Of uw schade wordt vergoed, en voor hoeveel, beoordeelt uw verzekeraar altijd zelf. Die beoordeling gebeurt op basis van uw individuele polisvoorwaarden en de specifieke omstandigheden van uw melding. Wij zijn geen partij in die beoordeling en kunnen geen uitspraak doen over dekking.',
          'Wat wij wél kunnen: uw melding technisch onderbouwen. Ons rapport documenteert de bevindingen zodanig dat de schadebehandelaar de oorzaak en omvang van de schade objectief kan beoordelen. Controleer daarom zelf ook uw polisvoorwaarden: welke risico\'s zijn meeverzekerd en binnen welke termijn moet u melden? Die kennis helpt u bij het gesprek met uw verzekeraar.',
        ],
      },
      {
        title: 'Praktische voorbereidingschecklist',
        paragraphs: [
          'Bereidt u zich voor op een schade melding? Gebruik deze checklist om uw dossier compleet te maken vóór het onderzoek start.',
        ],
        bullets: [
          "Maak foto's van de schade en de directe omgeving",
          'Noteer de datum van eerste constatering',
          'Bewaar facturen van eerdere reparaties',
          'Houd correspondentie met verzekeraar en eventueel VvE bij elkaar',
          'Lees uw polisvoorwaarden op dekking en meldtermijn',
          'Laat het lekonderzoek de oorzaak technisch vastleggen',
        ],
      },
    ],
    faqs: [
      { question: 'Vergoedt mijn verzekeraar het lekkagerapport?', answer: 'Dat beoordeelt uw verzekeraar op basis van uw polis en omstandigheden. Wij kunnen daar geen uitspraak over doen. In de praktijk gebruiken verzekerden het rapport om hun claim technisch te onderbouwen; of het onderzoek wordt vergoed hangt af van uw dekking.' },
      { question: 'Moet ik eerst mijn verzekeraar bellen voordat ik een onderzoek aanvraag?', answer: 'Wij adviseren om uw schade zo snel mogelijk te melden en gelijktijdig het onderzoek in te plannen. Zo beperkt u verdere schade en heeft u het rapport gereed wanneer de behandelaar erom vraagt.' },
      { question: 'Welke informatie uit het rapport is relevant voor mijn claim?', answer: 'Vooral het schadebeeld, de meetresultaten en de conclusie over de oorzaak. Dat zijn precies de onderdelen die een schadebehandelaar nodig heeft om de oorzaak en omvang van de schade te beoordelen.' },
      { question: 'Kan ik het rapport ook later gebruiken bij een nalatigheidsdiscussie?', answer: 'Ja, het rapport is een gedateerd technisch document dat de situatie op het moment van onderzoek vastlegt. Dat kan helpen wanneer later discussie ontstaat over de oorzaak of het moment van ontstaan.' },
    ],
  },

  'rapport-voor-vve': {
    metaTitle: 'Lekkagerapport voor VvE Rotterdam | Onderzoek & advies',
    metaDescription:
      'Lekkage in een appartementengebouw in Rotterdam? Een objectief VvE-rapport brengt gemeenschappelijke leidingen en schade in kaart. Vraag aan.',
    keywords:
      'lekkagerapport VvE, lekkage appartement gebouw, gemeenschappelijke leidingen onderzoek, VvE schaderapport, lekkage tussen appartementen',
    h1: 'Lekkageonderzoek en rapportage voor VvE\'s',
    intro:
      'In een appartementengebouw lopen leidingen door muren, vloeren en plafonds van meerdere woningen. Wanneer er dan een lekkage ontstaat, is de vraag niet alleen waar het lek zit, maar ook welk deel privé is en welk deel aan de vereniging toebehoort. Een technisch rapport geeft bestuur en bewoners houvast in die discussie.',
    praktijk: {
      title: 'Een praktijksituatie',
      paragraphs: [
        'In een gebouw met twaalf appartementen in Rotterdam-Oost zag de bewoner op de tweede verdieping een vochtplek onder het plafond. De onderbuurvrouw meldde op hetzelfde moment vocht in haar plafond. Het bestuur wilde weten of het lek in een privéleiding of in de gemeenschappelijke stijgleiding zat, want dat bepaalt wie wat betaalt.',
        'Het onderzoek toonde aan dat de lekkage in de mantelbuis van een gemeenschappelijke stijgleiding zat. Het rapport legde dit vast met meetpunten op meerdere verdiepingen, fotodocumentatie van de kruipruimte en een conclusie over de locatie van het lek. Daarmee kon het bestuur de herstelwerkzaamheden op de juiste manier opdragen.',
      ],
    },
    methoden: ['Vochtmeting op meerdere verdiepingen', 'Thermografisch onderzoek (FLUKE TiS55+)', 'Tracergasonderzoek', 'Endoscopische inspectie'],
    checklist: [
      'Foto\'s van de schade in alle betrokken appartementen',
      'Inzicht in privégedeelten versus gemeenschappelijke delen',
      'Toegang tot eventuele techniekruimtes of kruipruimte',
      'Bestuursbesluit of machtiging voor het onderzoek',
      'Correspondentie tussen bewoners en bestuur over de schade',
    ],
    rapportOnderdelen: ['Situatie en schadebeeld', 'Onderzoeksmethoden', 'Meetresultaten', 'Fotodocumentatie', 'Oorzaakanalyse', 'Conclusie en hersteladvies'],
    sections: [
      {
        title: 'Gemeenschappelijke leidingen: waar zit het eigendom?',
        paragraphs: [
          'In een appartementengebouw is het onderscheid tussen privégedeelten en gemeenschappelijke delen vaak bepalend voor wie de kosten draagt. Hoofdleidingen, stijgleidingen en de gebouwconstructie vallen doorgaans onder de vereniging; leidingen binnen de woning vallen bij de eigenaar. In de praktijk is die grens niet altijd even duidelijk, zeker wanneer leidingen door muren en vloeren van meerdere woningen lopen.',
          'Een technisch lekkagerapport brengt de route van het water in kaart en documenteert waar het lek zich bevindt. Daarmee ligt de technische basis voor de vraag of herstel ten laste komt van de vereniging of van een individuele eigenaar. De juridische beoordeling blijft uiteraard aan het bestuur en eventueel een juridisch adviseur.',
        ],
        bullets: [
          'Vastlegging van de route die het water heeft genomen',
          'Documentatie van het lekpunt in relatie tot privé- of gemeenschappelijk eigendom',
          'Meetpunten op meerdere verdiepingen voor een volledig beeld',
          'Conclusie die bestuur en bewoners op dezelfde feiten zet',
        ],
      },
      {
        title: 'Schade tussen appartementen: objectief vastleggen',
        paragraphs: [
          'Wanneer water van het ene appartement naar het andere stroomt, ontstaan er vaak twee tegengestelde belangen: de bewoner met schade wil snel herstel, de bewoner waar het water vandaan lijkt te komen wil weten of dat wel klopt. Zonder objectief onderzoek blijft het bij elkaars vermoedens.',
          'Ons onderzoek documenteert de situatie in beide woningen met dezelfde meetmethode en dezelfde fotostandaard. Zo ontstaat er één gedeeld feitenbeeld. Dat maakt het mogelijk om op basis van bevindingen te bespreken, in plaats van op basis van wie het luidst roept.',
        ],
        bullets: [
          'Dezelfde meetprocedure in elke betrokken woning',
          'Fotodocumentatie per ruimte met genummerde opnames',
          'Onderscheid tussen waarneming, vermoeden en bevestigde oorzaak',
          'Rapportage beschikbaar voor bestuur, bewoners en verzekeraar',
        ],
      },
      {
        title: 'Toegang tot meerdere woningen: zo regelen wij dat',
        paragraphs: [
          'Een goed onderzoek in een appartementengebouw vraagt soms om toegang tot meerdere woningen: de woning met de schade, de woning erboven of ernaast en soms een techniekruimte. Het bestuur kan dit vooraf communiceren zodat bewoners weten wanneer de specialist komt.',
          'Wij werken zo min mogelijk invasief: metingen gebeuren aan het oppervlak en inspecties via kleine toegangsopeningen waar dat nodig is. Alle openingen leggen we vast in het rapport, zodat herstel gericht kan plaatsvinden.',
        ],
        bullets: [
          'Vooraf duidelijk welke ruimtes nodig zijn en waarom',
          'Non-destructieve methoden als uitgangspunt',
          'Vaste fotostandaard zodat elke woning vergelijkbaar is gedocumenteerd',
          'Rapportage aan bestuur en eventueel de beheerder',
        ],
      },
      {
        title: 'Rapportage aan bestuur en beheerder',
        paragraphs: [
          'Het bestuur van een VvE heeft behoefte aan een rapport dat in een bestuursvergadering besproken kan worden: kort waar het lek zat, wat er is gemeten en wat er moet gebeuren. Ons rapport sluit daarop aan met een heldere conclusie en een hersteladvies in begrijpelijke taal.',
          'Voor de beheerder is het rapport bovendien documentatie voor het onderhoudsdossier van het gebouw: nuttig bij toekomstige herhaling van vochtproblemen of bij een verkoop van het pand.',
        ],
        bullets: [
          'Conclusie in begrijpelijke taal voor bestuur en bewoners',
          'Hersteladvies dat direct bruikbaar is voor een aannemer of installateur',
          'Documentatie voor het onderhoudsdossier van het gebouw',
        ],
      },
    ],
    faqs: [
      { question: 'Kan het bestuur een onderzoek laten uitvoeren zonder dat alle bewoners akkoord gaan?', answer: 'Dat hangt af van uw statuten en het besluitvormingsproces van de vereniging. In de praktijk volstaat meestal een bestuursbesluit om onderzoek naar gemeenschappelijke delen te laten uitvoeren. Wij bieden het rapport vervolgens aan als gedeeld feitenbeeld voor bestuur en bewoners.' },
      { question: 'Wat als het lek in een privéleiding blijkt te zitten?', answer: 'Dan leggen we dat vast in het rapport, inclusief de route van het water en het precieze lekpunt. De verdeling van kosten volgt uit de statuten en het modelreglement; het rapport geeft de technische onderbouwing voor die beoordeling.' },
      { question: 'Hoeveel woningen moeten we toegankelijk maken?', answer: 'Dat hangt af van de situatie. Vaak volstaan de woning met de schade en de woning erboven of ernaast. Wij geven vooraf aan welke ruimtes kansrijk zijn, zodat het bestuur dit gericht kan regelen.' },
      { question: 'Kan het rapport ook worden gebruikt bij de opstalverzekering van de vereniging?', answer: 'Ja, het rapport documenteert de oorzaak en omvang van de schade. Of en hoe de verzekering van de vereniging uitkeert, beoordeelt de verzekeraar op basis van de polisvoorwaarden van de vereniging.' },
    ],
  },

  'rapport-voor-huurder-verhuurder': {
    metaTitle: 'Lekkagerapport huurwoning Rotterdam | Huurder & verhuurder',
    metaDescription:
      'Vochtschade in een huurwoning in Rotterdam? Technisch onderzoek en een rapport dat huurder en verhuurder dezelfde feiten geeft. Vraag aan.',
    keywords:
      'lekkagerapport huurwoning, vochtschade huurder, lekkage verhuurder onderzoek, schaderapport huurwoning, lekkage huurwoning Rotterdam',
    h1: 'Technische vastlegging van lekkage in huurwoningen',
    intro:
      'Bij vocht in een huurwoning spelen twee belangen naast elkaar: de huurder wil dat het probleem wordt opgelost, de verhuurder wil weten wat er aan de hand is voordat er wordt geïnvesteerd. Een technisch rapport legt de situatie vast zodat beide partijen op dezelfde feiten bouwen.',
    praktijk: {
      title: 'Een praktijksituatie',
      paragraphs: [
        'Een huurder in Rotterdam-Zuid meldde al drie keer een vochtplek in de slaapkamer bij zijn verhuurder. De verhuurder liet twee keer schilderen, maar de plek kwam terug. De huurder wilde technische onderbouwing van waar het vocht vandaan kwam; de verhuurder wilde weten of er een lekkage was of een ventilatieprobleem.',
        'Het onderzoek gaf het antwoord: de vochtwaarden en de thermografische opnames wezen op condensvorming door een koudebrug in de buitenmuur, niet op een leidinglekkage. Het rapport maakte duidelijk dat het probleem bouwkundig was en niet in de installatie zat. Beide partijen konden daarmee de juiste vervolgstappen nemen.',
      ],
    },
    methoden: ['Vochtmeting', 'Thermografisch onderzoek (FLUKE TiS55+)', 'Visuele inspectie', 'Endoscopische inspectie'],
    checklist: [
      'Foto\'s van de vochtplek bij ontdekking en later moment',
      'Datum van eerste melding bij de verhuurder',
      'Kopieën van eerdere meldingen en correspondentie',
      'Overzicht van eerdere reparaties of schilderwerk',
      'Het huurcontract of woningdossier indien beschikbaar',
    ],
    rapportOnderdelen: ['Situatie en schadebeeld', 'Onderzoeksmethoden', 'Meetresultaten', 'Fotodocumentatie', 'Oorzaakanalyse', 'Conclusie en hersteladvies'],
    sections: [
      {
        title: 'Schadehistorie en eerdere meldingen',
        paragraphs: [
          'In huurwoningen is de geschiedenis van meldingen vaak belangrijk. Een vochtprobleem dat na herstel terugkomt, wijst op een oorzaak die niet is aangepakt. Wanneer u als huurder meldingen en herstelwerkzaamheden bijhoudt, ontstaat er een tijdslijn die het onderzoek veel waardevoller maakt.',
          'Wij vragen daarom standaard naar eerdere meldingen en reparaties. Die historie komt in het rapport te staan als context bij de bevindingen: het laat zien of de huidige schade nieuw is of een terugkerend patroon.',
        ],
        bullets: [
          'Vastlegging van de meldingshistorie in het rapport',
          'Foto\'s uit verschillende periodes geven context aan de bevindingen',
          'Onderscheid tussen nieuwe schade en terugkerende problematiek',
        ],
      },
      {
        title: 'Onderzoeksbevindingen en vastlegging van de situatie',
        paragraphs: [
          'Ons onderzoek documenteert de situatie zoals die bij inspectie werd aangetroffen: het schadebeeld, de meetresultaten op de betreffende plekken en de fotodocumentatie. Daarmee is de situatie objectief vastgelegd op een bepaald moment, met een datum die voor beide partijen vaststaat.',
          'Die vastlegging is nuttig wanneer er later discussie ontstaat over de omvang van de schade, of wanneer een verhuurder wil weten of de situatie is verbeterd na een reparatie. Een tweede meting kan dan met dezelfde methode worden vergeleken met het eerste rapport.',
        ],
        bullets: [
          'Objectieve vastlegging van het schadebeeld met datum',
          'Meetresultaten die herhaalbaar zijn bij een vervolgmeting',
          'Fotodocumentatie die bij herhaling vergelijkbaar is',
        ],
      },
      {
        title: 'Communicatie tussen betrokken partijen',
        paragraphs: [
          'Een rapport verandert niets aan de verdeling van rechten en plichten tussen huurder en verhuurder: die volgt uit het huurcontract en de wet. Wat het rapport wél doet, is de technische discussie wegnemen. Wanneer duidelijk is of er een lekkage is, waar die zit en of het herstel nodig is, kan het gesprek zich richten op de oplossing.',
          'Wij leveren het rapport aan de opdrachtgever. Die bepaalt zelf met wie het wordt gedeeld. In de praktijk zien we vaak dat huurder en verhuurder het rapport samen bespreken, eventueel met een huurcommissie of juridisch adviseur erbij.',
        ],
        bullets: [
          'Rapportage aan de opdrachtgever, deelbaar met de andere partij',
          'Technische onderbouwing die het gesprek over de oplossing mogelijk maakt',
          'Begrijpelijke taal zodat beide partijen de conclusie kunnen volgen',
        ],
      },
      {
        title: 'Overdracht van technische informatie',
        paragraphs: [
          'Wanneer het herstel wordt uitgevoerd door een installateur of aannemer, wil die partij weten wat er is vastgesteld. Ons rapport is daarvoor bruikbaar: het hersteladvies beschrijft wat er moet gebeuren, en de meetresultaten laten zien waar het probleem zich bevond.',
          'Na het herstel kan een vochtmeting aantonen dat de situatie is gecorrigeerd. Zo ontstaat er een volledige dossier: bevindingen vóór het herstel, het herstel zelf en de bevestiging erna.',
        ],
        bullets: [
          'Hersteladvies direct bruikbaar voor een herstelbedrijf',
          'Mogelijkheid tot vervolgmeting na het herstel',
          'Volledig dossier van constatering tot bevestiging van herstel',
        ],
      },
    ],
    faqs: [
      { question: 'Mag ik als huurder zelf een lekkageonderzoek laten uitvoeren?', answer: 'Ja, u mag als huurder zelf een onderzoek laten doen naar de situatie in uw woning. Stem de opdracht en kosten altijd vooraf af met de verhuurder als u verwacht dat die partij de bevindingen gebruikt voor herstel of vergoeding.' },
      { question: 'Wie betaalt het onderzoek?', answer: 'Dat maken huurder en verhuurder samen af. Soms betaalt de verhuurder omdat de bevindingen ook voor haar relevant zijn, soms de huurder omdat technische onderbouwing het doel is. Wij bespreken de kosten vooraf en kunnen beide partijen het rapport toewijzen.' },
      { question: 'Wat als het onderzoek geen lekkage vindt?', answer: 'Ook dan heeft u wat aan het rapport: het uitsluiten van een lekkage is een bevinding die richting geeft. Vaak wijst het beeld dan op ventilatie, condens of een bouwkundige oorzaak, en dat leggen we in de analyse uit.' },
      { question: 'Kunnen jullie het herstel ook uitvoeren?', answer: 'Nee, wij voeren geen herstelwerkzaamheden uit. Ons rapport bevat wel een hersteladvies dat uw installateur of aannemer direct kan gebruiken.' },
    ],
  },

  'rapport-voor-vastgoedbeheer': {
    metaTitle: 'Lekkagerapport vastgoedbeheer Rotterdam | Dossiervorming',
    metaDescription:
      'Terugkerende vochtschade of meerdere woningen met lekkage? Technische rapportage en dossiervorming voor vastgoedbeheerders in Rotterdam. Vraag aan.',
    keywords:
      'lekkagerapport vastgoedbeheer, vochtschade portefeuille, lekkage bedrijfspand, dossiervorming lekkage, lekdetectie beheerder Rotterdam',
    h1: 'Technische lekkagerapportage voor vastgoedbeheerders',
    intro:
      'Als beheerder van meerdere woningen of commerciële panden wilt u dat elk vochtprobleem leidt tot één ding: een duidelijk dossier waar u mee verder kunt. Naar de eigenaar, naar de verzekeraar en naar het herstelbedrijf.',
    praktijk: {
      title: 'Een praktijksituatie',
      paragraphs: [
        'Een beheerder met zestien woningen in Rotterdam kreeg bij drie verschillende woningen dezelfde melding: vocht in het plafond van de badkamer. Drie keer een herstelbedrijf laten kijken betekende drie keer een andere conclusie. Een structureel aanpak was nodig.',
        'Met een standaard onderzoeksprocedure per woning — vochtmeting, thermografie met de FLUKE TiS55+ en fotografie volgens vaste methode — bleek dat twee van de drie lekkages dezelfde oorzaak hadden: verouderde afvoeraansluitingen van hetzelfde bouwjaar. De rapporten vormden samen het dossier waarmee de beheerder een structureel vervangingsplan kon onderbouwen.',
      ],
    },
    methoden: ['Vochtmeting', 'Thermografisch onderzoek (FLUKE TiS55+)', 'Drukonderzoek', 'Endoscopische inspectie'],
    checklist: [
      'Overzicht van panden met adres en bouwjaar',
      'Foto\'s van de huidige schade per pand',
      'Historie van eerdere meldingen per woning of pand',
      'Toegangsinformatie en aanwezigheid van bewoners',
      'Bestaande rapportages van eerdere onderzoeken',
    ],
    rapportOnderdelen: ['Situatie en schadebeeld', 'Onderzoeksmethoden', 'Meetresultaten', 'Fotodocumentatie', 'Oorzaakanalyse', 'Conclusie en hersteladvies'],
    sections: [
      {
        title: 'Meerdere woningen en commerciële panden',
        paragraphs: [
          'Wanneer u beheerder bent van meerdere woningen of panden, wilt u dat elk onderzoek op dezelfde manier wordt uitgevoerd en gerapporteerd. Dat maakt rapporten onderling vergelijkbaar en maakt het mogelijk om patronen te herkennen over uw portefeuille heen.',
          'Wij hanteren daarom een vaste procedure per inspectie: dezelfde meetmethode, dezelfde fotostandaard en dezelfde rapportstructuur. Of het nu gaat om één bovenwoning of een heel pand met meerdere gebruikers.',
        ],
        bullets: [
          'Vaste meetprocedure per inspectie',
          'Rapporten die onderling vergelijkbaar zijn',
          'Herkenning van patronen over meerdere panden',
        ],
      },
      {
        title: 'Terugkerende schade: verder dan symptoombestrijding',
        paragraphs: [
          'Terugkerende vochtschade in hetzelfde pand of dezelfde woning is een signaal dat de oorzaak niet is aangepakt. Herhaaldelijk schilderen of plafondherstel lost het probleem niet op; het verschuift alleen de kosten.',
          'Een technisch onderzoek brengt in kaart waar het water vandaan komt en waarom het probleem terugkeert. Het rapport documenteert bovendien de eerdere reparaties, zodat duidelijk wordt wat er al is geprobeerd en waarom dat niet heeft gewerkt.',
        ],
        bullets: [
          'Analyse van de oorzaak in plaats van het symptoom',
          'Vastlegging van eerdere reparaties en hun beperkte effect',
          'Hersteladvies gericht op de structurele oplossing',
        ],
      },
      {
        title: 'Dossiervorming en overdracht naar herstelbedrijven',
        paragraphs: [
          'Elk rapport is een dossieronderdeel: gedateerd, met uniek rapportnummer en volledige documentatie van de bevindingen. Daarmee bouwt u per pand een technisch dossier op dat waardevol is bij verkoop, verzekering en onderhoudsplanning.',
          'Voor het herstelbedrijf is het rapport direct bruikbaar: het hersteladvies beschrijft wat er moet gebeuren en de meetresultaten laten zien waar het probleem zat. Dat verkort de voorbereiding en voorkomt dat het herstelbedrijf opnieuw moet zoeken.',
        ],
        bullets: [
          'Gedateerd rapport met uniek nummer per onderzoek',
          'Dossiervorming per pand of per woning',
          'Hersteladvies dat een herstelbedrijf direct kan oppakken',
        ],
      },
      {
        title: 'Onderhoudsplanning op basis van bevindingen',
        paragraphs: [
          'Rapporten uit meerdere woningen geven samen een beeld van de technische staat van uw portefeuille. Wanneer meerdere woningen dezelfde leeftijdsgerelateerde oorzaak tonen, wordt dat een onderhoudssignaal in plaats van losse incidenten.',
          'Wij leveren op verzoek een samenvattend overzicht van meerdere onderzoeken in uw portefeuille, zodat u prioriteiten kunt stellen in het onderhoudsplan.',
        ],
        bullets: [
          'Patroonherkenning over meerdere rapporten',
          'Onderhoudssignaal bij terugkerende leeftijdsgerelateerde oorzaak',
          'Optioneel samenvattend overzicht bij meerdere onderzoeken',
        ],
      },
    ],
    faqs: [
      { question: 'Kunnen jullie meerdere woningen in één bezoek onderzoeken?', answer: 'Dat hangt af van de omvang en de afstand tussen de panden. Bij meerdere woningen in hetzelfde gebouw of dezelfde buurt is dat vaak mogelijk. We plannen het vooraf met u in, zodat u met bewoners en gebruikers kunt afstemmen.' },
      { question: 'Kunnen rapporten in de stijl van onze eigen administratie worden geleverd?', answer: 'Onze rapporten volgen een vaste, professionele structuur met onderzoeksgegevens, bevindingen en conclusie. Laat ons weten welke informatie uw administratie nodig heeft, dan houden we daar rekening mee binnen die structuur.' },
      { question: 'Wat als een herstelbedrijf het niet eens is met de bevindingen?', answer: 'Het rapport beschrijft de gebruikte methoden en meetresultaten, zodat een derde partij de bevindingen kan toetsen. Bij onenigheid kunnen we het onderzoek aanvullen met een aanvullende meting of uitleggen hoe de conclusie tot stand kwam.' },
      { question: 'Is het tarief anders voor meerdere panden?', answer: 'Het basistarief van €395,- exclusief btw geldt per onderzoek op locatie. Voor meerdere panden of structurele samenwerking bespreken we de mogelijkheden vooraf met u.' },
    ],
  },

  'rapport-voor-particulieren': {
    metaTitle: 'Lekkagerapport particulier Rotterdam | Eigen woning',
    metaDescription:
      'Duidelijkheid over waterschade in uw eigen woning in Rotterdam? Technisch onderzoek met helder rapport en hersteladvies. Vraag vandaag aan.',
    keywords:
      'lekkagerappart particulier, lekkage eigen woning, vochtschade woning onderzoek, lekkage rapport particulier, lekdetectie woning Rotterdam',
    h1: 'Lekkagerapport voor eigen woning en administratie',
    intro:
      'Wanneer u zelf eigenaar bent van de woning waarin het vocht verschijnt, wilt u één ding: weten waar het vandaan komt voordat er iets wordt opengebroken. Een lekkagerapport geeft u die duidelijkheid, en geeft u iets om op terug te vallen bij het herstel.',
    praktijk: {
      title: 'Een praktijksituatie',
      paragraphs: [
        'Een eigenaar van een jaren-dertig-woning in Rotterdam-Noord zag na een natte herfst een vochtplek in de hoek van de slaapkamer. Het herstelbedrijf dat hij belde wilde direct de muur openbreken. Vóór hij daarmee akkoord ging, vroeg hij een lekonderzoek aan.',
        'De vochtmetingen en thermografische opnames lieten zien dat het water langs de dakansluiting naar binnen kwam, niet uit de leidingen. Het herstel kon daarmee plaatsvinden op het dak in plaats van in de slaapkamer, met een behoorlijk verschil in kosten en overlast.',
      ],
    },
    methoden: ['Vochtmeting', 'Thermografisch onderzoek (FLUKE TiS55+)', 'Tracergasonderzoek', 'Visuele inspectie'],
    checklist: [
      "Foto's van de vochtplek en de omgeving",
      'De datum waarop u de schade voor het eerst zag',
      'Overzicht van eerdere reparaties in de buurt van de schade',
      'Bouwkundige informatie zoals tekeningen of bouwjaar',
      'Eventuele correspondentie met een herstelbedrijf',
    ],
    rapportOnderdelen: ['Situatie en schadebeeld', 'Onderzoeksmethoden', 'Meetresultaten', 'Fotodocumentatie', 'Oorzaakanalyse', 'Conclusie en hersteladvies'],
    sections: [
      {
        title: 'Duidelijkheid over waterschade in uw eigen woning',
        paragraphs: [
          'Een vochtplek die blijft groeien, schimmel die terugkomt of een plafond dat begint te bladderen: het geeft onrust als u niet weet waar het vandaan komt. Zonder onderzoek blijft u gokken, en elke gok is in een woning duur.',
          'Ons onderzoek brengt de situatie objectief in kaart. Met vochtmetingen, thermografie en visuele inspectie bepalen we waar het water vandaan komt en welke route het heeft genomen. Het antwoord staat in een rapport dat u kunt lezen zonder technische kennis.',
        ],
        bullets: [
          'Onderzoek naar de oorzaak, niet naar het symptoom',
          'Non-destructieve methoden als uitgangspunt',
          'Conclusie in begrijpelijke taal',
        ],
      },
      {
        title: 'Onderzoek voorafgaand aan herstel',
        paragraphs: [
          'Herstelwerkzaamheden zonder diagnose zijn in de praktijk vaak duurder dan een onderzoek met diagnose vooraf. Het herstelbedrijf dat blind op zoek gaat naar een lek breekt meer open dan nodig, en de kans bestaat dat het echte probleem onaangeroerd blijft.',
          'Met een voorafgaand onderzoek weet het herstelbedrijf waar het moet werken. Het hersteladvies in ons rapport beschrijft wat er moet gebeuren, en de fotodocumentatie laat zien hoe de situatie was vóór het herstel.',
        ],
        bullets: [
          'Gericht herstel in plaats van openbreken op goed geluk',
          'Hersteladvies dat uw herstelbedrijf direct kan gebruiken',
          'Fotodocumentatie van de situatie vóór herstel',
        ],
      },
      {
        title: 'Technisch onderbouwde vervolgstappen',
        paragraphs: [
          'Het rapport maakt onderscheid tussen wat is waargenomen, wat wordt vermoed en wat technisch is bevestigd. Dat onderscheid is belangrijk wanneer u de volgende stap neemt: u weet dan precies wat vaststaat en wat nog extra aandacht vraagt.',
          'Is de beschikbare informatie onvoldoende om met zekerheid een oorzaak vast te stellen? Dan zegt het rapport dat ook, inclusief welke aanvullende controle zinvol is. U loopt dus niet weg met een schijnzekerheid.',
        ],
        bullets: [
          'Expliciet onderscheid tussen waarneming, vermoeden en bevestiging',
          'Aanbeveling voor aanvullende controle wanneer dat nodig is',
          'Conclusie die aansluit op uw vervolgstappen',
        ],
      },
      {
        title: 'Documentatie van bestaande schade en overleg met een herstelbedrijf',
        paragraphs: [
          'Ook als u het herstel al hebt gepland, is documentatie van de bestaande schade waardevol. De foto\'s en meetresultaten laten zien hoe de situatie was vóórdat er werd gewerkt, en bieden houvast als er later discussie ontstaat over de omvang van de schade of het effect van het herstel.',
          'In het overleg met een herstelbedrijf helpt het rapport om het gesprek op feiten te voeren: de bevindingen liggen er, het hersteladvies beschrijft de oplossing. Na het herstel kan een vochtmeting bevestigen dat de situatie is gecorrigeerd.',
        ],
        bullets: [
          'Documentatie van de schade vóór het herstel',
          'Feitelijke basis voor het overleg met het herstelbedrijf',
          'Mogelijkheid tot vervolgmeting na afronding van het herstel',
        ],
      },
    ],
    faqs: [
      { question: 'Moet ik thuis zijn tijdens het onderzoek?', answer: 'Ja, dat is het handigst. De specialist heeft toegang nodig tot de schadeplek en vaak ook tot aangrenzende ruimtes. Bij vragen over de geschiedenis van de schade kan hij u direct iets vragen.' },
      { question: 'Hoe lang duurt het onderzoek?', answer: 'Het basistarief omvat maximaal drie uur onderzoek op locatie. Veel onderzoeken zijn binnen die tijd afgerond. Is er meer tijd nodig, dan stemmen we dat vooraf met u af.' },
      { question: 'Wanneer ontvang ik het rapport?', answer: 'Na het onderzoek werken we de bevindingen uit tot een technisch rapport. U ontvangt dit zo snel mogelijk na het bezoek; de exacte levering stemmen we af bij de aanvraag.' },
      { question: 'Wat als het onderzoek iets anders laat zien dan ik verwachtte?', answer: 'Dat komt regelmatig voor: vocht blijkt bijvoorbeeld van condens in plaats van een leiding. Ook dat is een nuttige uitkomst, want het rapport legt dan vast waar u wél rekening mee moet houden en wat de juiste vervolgstap is.' },
    ],
  },
} as const;

type ReportPageKey = keyof typeof reportPages;

export type ReportPageContent = (typeof reportPages)[ReportPageKey];

export const reportSlugs = Object.keys(reportPages) as ReportPageKey[];
