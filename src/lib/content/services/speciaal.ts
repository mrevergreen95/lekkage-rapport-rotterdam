import type { PageContent } from '@/lib/content/types';

export const speciaalContent: Record<string, PageContent> = {
  'erkend-lekdetectierapport': {
    sections: [
      {
        title: 'Waarom een technisch rapport belangrijk is',
        paragraphs: [
          'Na een lekkage wil u vaak snel duidelijkheid, maar ook zekerheid voor uw verzekeraar en de aannemer die het herstel uitvoert. Een rapport met meetresultaten, foto-onderbouwing en een helder advies voorkomt discussie over de oorzaak en maakt de vervolgstap eenvoudiger.',
          'Het rapport beschrijft wat er is gemeten, waar het lek zit, welke methoden zijn gebruikt en wat de aanbevolen aanpak is. Daardoor is het ook bruikbaar voor een tweede beoordeling.',
        ],
      },
      {
        title: 'Wat er in het rapport staat',
        paragraphs: [
          'Het rapport bevat de bevindingen van het onderzoek, de gebruikte meetmethoden en de meetresultaten. Daarnaast geven wij een advies over de vervolgstap, zodat u weet welke herstelmaatregelen nodig zijn en welke niet.',
        ],
        bullets: [
          'Beschrijving van de bevindingen en de locatie van het lek',
          'Meetresultaten van vocht, infrarood en druk',
          'Gebruikte methoden en de reden daarvoor',
          'Advies over de vervolgstap en herstelopties',
        ],
      },
      {
        title: 'Bruikbaar voor verzekeraar en aannemer',
        paragraphs: [
          'Met dit rapport kunt u uw verzekeraar informeren over de oorzaak van de schade. Een aannemer kan er gericht mee werken, zonder eerst op zoek te gaan naar het lek. Dat bespaart tijd en voorkomt dubbel werk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wordt het rapport door verzekeraars geaccepteerd?',
        answer: 'Ons rapport is geschreven om door verzekeraars te worden beoordeeld. Of en in welke mate schade wordt vergoed, hangt af van uw polis en de afspraken met uw verzekeraar.',
      },
      {
        question: 'Hoe lang duurt het voordat ik het rapport heb?',
        answer: 'Het rapport ontvangt u na het onderzoek. Hoe lang dat duurt, hangt af van de omvang van het onderzoek en de situatie in uw woning.',
      },
      {
        question: 'Kan ik het rapport ook achteraf laten opstellen?',
        answer: 'Dat is in veel gevallen mogelijk, zolang de sporen van het lek nog meetbaar zijn. Neem contact met ons op om de mogelijkheden te bespreken.',
      },
    ],
  },

  'second-opinion-lekkage': {
    sections: [
      {
        title: 'Een tweede blik als de eerste diagnose niet overtuigt',
        paragraphs: [
          'Er ligt een diagnose op tafel, en daarmee een offerte die flink uitpakt of een herstel dat uw twijfel niet wegneemt. Misschien noemt de vakman een oorzaak die niet past bij wat u ziet, of klopt de voorgestelde omvang niet met de klacht. Twijfel in dat moment is gezond: een herstel dat op een vermoeden rust, lost het probleem niet op en is het duurste herstel dat u kunt kopen.',
          'Een second opinion lost die twijfel op met metingen in plaats van met een tweede mening. Wij voeren zelf geen herstel uit en hebben geen belang bij de uitkomst; ons werk is om vast te stellen wat de metingen ondersteunen, en niets daarboven.',
        ],
      },
      {
        title: 'Hoe wij een eerdere diagnose toetsen',
        paragraphs: [
          'Wij beginnen bij de eerdere bevinding: welke oorzaak is genoemd, met welke methode is die vastgesteld en welk herstel volgt daaruit? Daarna controleren wij die conclusie met onze eigen meetopzet: thermografie met de FLUKE TiS55+ om het vocht- en temperatuurpatroon in beeld te brengen, vochtmetingen in de genoemde zones en, waar de diagnose op leidingen rust, een gescheiden drukproef.',
          'Belangrijk daarbij is dat wij ook actief naar alternatieve oorzaken zoeken. Als de metingen de eerdere diagnose ondersteunen, staat dat in het rapport met de meetwaarden erbij. Als de metingen een andere oorzaak aannemelijk maken, staat dat erin, met dezelfde onderbouwing. Beide uitkomsten zijn waardevol; alleen een vermoeden is dat niet.',
        ],
        bullets: [
          'Toetsing van de eerdere diagnose aan eigen metingen',
          'Thermografie, vochtmeting en gescheiden drukproeven',
          'Actief zoeken naar alternatieve oorzaken',
          'Schriftelijke rapportage die beide uitkomsten aankan',
        ],
      },
      {
        title: 'Waar u de tweede mening voor kunt gebruiken',
        paragraphs: [
          'Het rapport is geschreven om mee in gesprek te gaan: met de vakman die de eerste diagnose stelde, met een tweede vakman die een offerte maakt, of met uw verzekeraar bij een lopende schademelding. Wordt de diagnose bevestigd, dan heeft u de zekerheid dat het voorgestelde herstel klopt. Wordt die bijgesteld, dan voorkomt het rapport een herstel dat het probleem niet had opgelost.',
          'Hoe een verzekeraar de bevindingen en een eventuele schadevergoeding weegt, beoordeelt de verzekeraar aan de hand van uw polisvoorwaarden. Ons rapport levert de feitelijke onderbouwing; de beoordeling ligt daar.',
        ],
      },
      {
        title: 'Praktijksituatie: de offerte voor een hele dakvernieuwing',
        paragraphs: [
          'Na een plafondvlek kregen bewoners een offerte voor een volledige dakvernieuwing, gebaseerd op één bezichtiging. Vóór het tekenen lieten zij ons het verhaal meten. Ons onderzoek wees een vochtige zone aan rond één dakdoorvoering; de rest van het dak was droog, met de meetwaarden voor elke zone vastgelegd.',
          'Herstel van die ene doorvoering beëindigde de lekkage; de dakvernieuwing bleef achterwege. Dit scenario is illustratief bedoeld; elke situatie vraagt een eigen onderzoek.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mag ik een second opinion aanvragen als er al een vakman is geweest?',
        answer: 'Ja. Een tweede meting bevestigt of bijstelt de eerste diagnose, en is juist daarom bedoeld. Wij werken op basis van uw klacht en de eerdere bevinding, zonder dat u een toelichting van de eerste vakman nodig heeft.',
      },
      {
        question: 'Voeren jullie ook het herstel uit?',
        answer: 'Nee. Wij voeren uitsluitend onderzoek uit en leveren het rapport. Het herstel laat u uitvoeren door een vakman van uw keuze, en dat is bewust: onafhankelijkheid staat of valt met die scheiding.',
      },
      {
        question: 'Wat als de metingen het eens zijn met de eerste diagnose?',
        answer: 'Dan is dat een waardevolle uitkomst: u weet dat het voorgestelde herstel op feiten rust, met de meetwaarden als bevestiging in het rapport. Twijfel die door metingen wordt weggenomen, is twijfel die u niet hoeft mee te dragen.',
      },
      {
        question: 'Is een second opinion ook bruikbaar bij een lopende schademelding?',
        answer: 'Ja. Het rapport kan dienen als onafhankelijke onderbouwing in het contact met uw verzekeraar. Hoe de melding en het onderzoek worden beoordeeld, hangt af van uw polisvoorwaarden en ligt bij de verzekeraar.',
      },
      {
        question: 'Wat kost een second opinion?',
        answer: 'Wij werken met een vast tarief van €395,- excl. btw voor het onderzoek ter plaatse, de metingen en het schriftelijke rapport. Dat tarief staat vooraf vast, ook als de toetsing langer duurt dan gedacht.',
      },
    ],
  },

  'warmteverlies-tocht-inspectie': {
    sections: [
      {
        title: 'Waar het geld warmt dat u niet ontvangt',
        paragraphs: [
          'Een woning die tocht of ongelijkmatig opwarmt, verliest warmte op plekken die u niet ziet: langs kozijnen, bij de aansluiting van gevel op dak, door de zoldervloer, rond leidingdoorvoeren en bij de drempel van de voordeur. Dat verlies uit zich in een hoger verbruik, in koude plekken aan de binnenkant en vaak ook in vocht, omdat koud oppervlak vocht sneller laat condenseren.',
          'Die laatste combinatie maakt dit onderzoek meer dan een energieklus. Waar warmte ontsnapt, ontstaat vaak ook het vochtbeeld dat anders als een onverklaarbare plek of schimmelrand wordt behandeld. Eén inspectie maakt beide zichtbaar in hetzelfde beeld.',
        ],
      },
      {
        title: 'Thermografie van binnen en buiten, met de woning op temperatuur',
        paragraphs: [
          'Met de FLUKE TiS55+ nemen wij de woning op vanaf de binnenkant en, waar mogelijk, vanaf de gevel. Het temperatuurverschil tussen binnen en buiten maakt het warmteverlies zichtbaar als kleurverloop: koude plekken aan de binnenkant, warme zones aan de buitenkant, telkens op de plekken waar de scheidingswand het laat zwikken.',
          'Wij combineren het beeld met vochtmetingen op de plekken die afwijken, zodat vaststaat of een koude zone alleen warmteverlies is of ook vocht vasthoudt. Het rapport beschrijft de gevonden zones, rangschikt ze naar impact en benoemt per zone welke maatregel het meest voor de hand ligt.',
        ],
        bullets: [
          'Thermografisch onderzoek van gevels, kozijnen en dakaansluitingen',
          'Inspectie van zoldervloer, kruipruimtevloer en leidingdoorvoeren',
          'Vochtmeting op koude zones om condensatie vast te stellen',
          'Rangschikking van verliespunten naar impact in het rapport',
        ],
      },
      {
        title: 'Van beeld naar een ranglijst van maatregelen',
        paragraphs: [
          'Niet elk verliespunt verdient dezelfde prioriteit. Het rapport zet de gevonden zones in volgorde van impact, zodat de eerste investering daar gaat waar de meting de grootste winst laat zien. Dat kan afdichting zijn, het herstel van een aansluiting, of het aanpakken van een vochtprobleem dat eerst moet worden opgelost voordat isoleren zin heeft.',
          'Welke maatregel u uiteindelijk kiest, bepaalt u met uw eigen installateur of adviseur; het rapport levert de feitelijke onderbouwing per zone. Voor de schadeafhandeling geldt dat de beoordeling van eventuele gevolgschade bij uw verzekeraar ligt, aan de hand van de polisvoorwaarden.',
        ],
      },
      {
        title: 'Praktijksituatie: de koude hoek die een vochtprobleem bleek',
        paragraphs: [
          'Bewoners meldden een hoek in de woonkamer die nooit warm werd, en een hogere energierekening dan verwacht. Onze thermografie toonde een koude zone op de hoekaansluiting van de gevel; de vochtmeting ter plaatse bevestigde vocht in het binnenblad.',
          'Na herstel van de aansluiting en droging van de zone werd de hoek warm en verdween de condensvorming. Dit voorbeeld dient als illustratie; elke woning vraagt een eigen inspectie.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet de woning verwarmd zijn tijdens de inspectie?',
        answer: 'Ja. Thermografie heeft een temperatuurverschil tussen binnen en buiten nodig om verlies zichtbaar te maken. Wij geven vooraf aan hoe de woning rond het bezoek op temperatuur kan blijven, zodat het beeld bruikbaar is.',
      },
      {
        question: 'Kan de inspectie ook in de zomer worden uitgevoerd?',
        answer: 'In de zomer is het verschil tussen binnen en buiten vaak te klein voor een betrouwbaar beeld. Wij adviseren daarom meestal het stookseizoen of een periode met duidelijk temperatuurverschil af te wachten, en stellen het moment daarop af.',
      },
      {
        question: 'Geeft het rapport aan welke isolatie ik nodig heb?',
        answer: 'Het rapport laat zien waar de warmte weglekt en rangschikt de zones naar impact. Welke isolatiemaatregel het beste past, kiest u samen met uw adviseur of installateur op basis van die bevindingen.',
      },
      {
        question: 'Waarom wordt vocht bij een warmteverliesinspectie meegenomen?',
        answer: 'Omdat de twee vaak samengaan: koud oppervlak laat vocht condenseren en vochtig oppervlak koelt anders af. Eén inspectie maakt beide zichtbaar, zodat u niet twee keer een vakman naar dezelfde zone stuurt.',
      },
      {
        question: 'Is het rapport ook bruikbaar voor een verduurzamingssubsidie?',
        answer: 'Ons rapport is een technisch document met meetwaarden per zone. Of een specifieke regeling het accepteert als onderbouwing, hangt af van de voorwaarden van die regeling; daar kunnen wij vooraf een inschatting van geven.',
      },
    ],
  },

  'technisch-hersteladvies': {
    sections: [
      {
        title: 'De lekkage is gevonden, nu de juiste beslissing',
        paragraphs: [
          'Als de bron van de lekkage bekend is, begint de moeilijkste fase pas: kiezen. Moet de hele afdichting worden vernieuwd of volstaat één aansluiting? Is het verstandig de dekvloer te openen, of kan het herstel vanaf de onderkant? Zijn de offertes die op tafel liggen gebaseerd op de bevindingen, of op een vuistregel?',
          'Zonder technisch onderbouwd advies wordt die keuze gemaakt op gevoel of op de overtuigendste offerte. Dat leidt in de praktijk tot twee soorten kosten: te zwaar herstel dat niet nodig was, of te licht herstel waarna het probleem terugkeert. Beide zijn te voorkomen met een advies dat op metingen rust.',
        ],
      },
      {
        title: 'Van meetgegevens naar een herstelplan met alternatieven',
        paragraphs: [
          'Wij stellen het advies op op basis van de metingen uit ons eigen onderzoek, of op basis van een bestaand rapport dat wij kritisch toetsen. Het plan beschrijft de oorzaak, de zones die betrokken zijn en de herstelopties die daarbij passen, met per optie de voor- en nadelen en de verwachte omvang van de werkzaamheden.',
          'Belangrijk is de volgorde: welke maatregel eerst moet, welke zones kunnen wachten en waar droging vóór het afsluiten van de constructie nodig is. Dat voorkomt het klassieke patroon waarbij een nieuwe afwerking wordt aangebracht over een constructie die nog vocht bevat, met terugkeer van de klacht als gevolg.',
        ],
        bullets: [
          'Analyse van de oorzaak op basis van meetgegevens',
          'Herstelopties per zone met voor- en nadelen',
          'Advies over volgorde, inclusief droging waar nodig',
          'Aanknopingspunten om offertes van vakmensen te vergelijken',
        ],
      },
      {
        title: 'Onafhankelijk advies dat u kunt gebruiken bij elke vakman',
        paragraphs: [
          'Wij voeren het herstel niet uit, en dat is bewust. Het advies is geschreven om mee te nemen naar de vakman van uw keuze, of naar meerdere vakmensen als u offertes wilt vergelijken. Omdat het plan op meetwaarden rust, kunnen die offertes op inhoud worden vergeleken in plaats van op omvang.',
          'Voor de schadeafhandeling kan het advies samen met het onderzoeksrapport dienen als feitelijke onderbouwing richting uw verzekeraar. Of en in welke mate schade wordt vergoed, beoordeelt de verzekeraar aan de hand van de polisvoorwaarden.',
        ],
      },
      {
        title: 'Praktijksituatie: twee offertes, drie keer verschil',
        paragraphs: [
          'Na een bevestigde badkamerlekkage lagen er twee offertes: één voor het vernieuwen van de complete afdichtingsconstructie, één voor een lokale behandeling van één aansluiting. Ons advies plaatste beide opties naast de meetgegevens en concludeerde dat de lokale behandeling volstond, mits de natte zone in de vloer eerst werd gedroogd.',
          'De combinatie van lokaal herstel en droging hield het herstel beperkt en voorkomde terugkeer. Dit scenario is als voorbeeld bedoeld; elke situatie vraagt een eigen advies op basis van eigen metingen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wanneer is een technisch hersteladvies zinvol?',
        answer: 'Zodra er meerdere herstelopties naast elkaar staan en u twijfelt over omvang of volgorde, bijvoorbeeld bij tegenvallende offertes, bij een herstel dat eerder al mislukte of bij schade die over meerdere zones is verspreid.',
      },
      {
        question: 'Kan het advies worden opgesteld zonder eigen onderzoek door jullie?',
        answer: 'Dat kan, mits er een technisch rapport met meetwaarden ligt dat wij kunnen toetsen. Zonder metingen is elk advies een vermoeden, en dat willen wij expliciet niet leveren.',
      },
      {
        question: 'Voeren jullie het herstel zelf uit?',
        answer: 'Nee. Wij leveren onderzoek en advies; het herstel laat u uitvoeren door een vakman van uw keuze. Die scheiding houdt het advies onafhankelijk.',
      },
      {
        question: 'Helpt het advies ook bij het vergelijken van offertes?',
        answer: 'Ja, dat is een van de belangrijkste toepassingen. Omdat het plan de herstelopties per zone met de bijbehorende omvang beschrijft, kunt u offertes vergelijken op inhoud in plaats van op totaalprijs.',
      },
      {
        question: 'Wordt het advies vergoed door de verzekeraar?',
        answer: 'Dat hangt af van uw polisvoorwaarden en de beoordeling door uw verzekeraar. Samen met het onderzoeksrapport vormt het advies de feitelijke onderbouwing die een verzekeraar doorgaans vraagt om de melding te beoordelen.',
      },
    ],
  },
};
