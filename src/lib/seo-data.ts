// Central SEO data registry for GP Auto's.
// Used by the dynamic city and service routes.

export interface FaqItem {
    question: string;
    answer: string;
}

export interface City {
    slug: string;
    name: string;
    region: string;
    distance: string;
    description: string;
    metaDescription: string;
    intro: string;
    whyChoose: string[];
    routeTip: string;
    featuredServiceSlugs: string[];
    nearbyCitySlugs: string[];
    faqs: FaqItem[];
}

export interface Service {
    slug: string;
    name: string;
    shortDescription: string;
    longDescription: string;
    metaDescription: string;
    icon: string;
    intro: string;
    idealFor: string[];
    checklist: string[];
    faqs: FaqItem[];
    relatedServiceSlugs: string[];
}

export interface VagBrand {
    slug: string;
    name: string;
    tagline: string;
    description: string;
}

// ============================================
// CITIES - Lichtenvoorde + surrounding towns
// ============================================
export const cities: City[] = [
    {
        slug: 'lichtenvoorde',
        name: 'Lichtenvoorde',
        region: 'Oost Gelre',
        distance: '0 km',
        description: 'Onze thuisbasis in het hart van de Achterhoek. Bezoek onze werkplaats aan de Galileïstraat voor premium VAG onderhoud.',
        metaDescription: "Autogarage in Lichtenvoorde voor onderhoud, diagnose en reparatie. GP Auto's is uw lokale VAG specialist in de Achterhoek.",
        intro: 'Wie in Lichtenvoorde een autogarage zoekt, wil vooral snelheid, duidelijkheid en iemand die VAG-modellen echt kent. Dat is precies waar GP Auto\'s op is ingericht.',
        whyChoose: [
            'U brengt uw auto direct naar een werkplaats in Lichtenvoorde zelf, zonder omrijden naar een dealer buiten de regio.',
            'Wij combineren onderhoud, diagnose en reparatie voor Audi, Volkswagen, SEAT en Skoda in een aanpak die past bij dagelijks gebruik.',
            'U krijgt een helder advies over wat direct moet gebeuren en wat nog even kan wachten.',
        ],
        routeTip: 'Vanaf het centrum van Lichtenvoorde bent u in een paar minuten bij onze werkplaats aan de Galileïstraat. Voor dorpen in Oost Gelre is dit meestal de praktischste keuze.',
        featuredServiceSlugs: ['onderhoud-service', 'diagnose-storing', 'software-chiptuning', 'remmen-wielophanging'],
        nearbyCitySlugs: ['groenlo', 'varsseveld', 'aalten'],
        faqs: [
            {
                question: 'Is GP Auto\'s een logische keuze voor inwoners van Lichtenvoorde?',
                answer: 'Ja. U zit lokaal, kunt snel langs voor onderhoud of diagnose en hoeft niet onnodig ver te rijden voor een specialistische VAG-aanpak.',
            },
            {
                question: 'Kunnen onderhoud en diagnose worden gecombineerd?',
                answer: 'Dat kan vaak prima. Daarmee bespaart u tijd en kunnen eventuele aandachtspunten direct worden besproken.',
            },
            {
                question: 'Werken jullie alleen voor mensen uit Lichtenvoorde?',
                answer: 'Nee. Wij ontvangen ook klanten uit de hele Achterhoek, maar Lichtenvoorde blijft onze basis en daarom de snelste instap voor lokale klanten.',
            },
        ],
    },
    {
        slug: 'groenlo',
        name: 'Groenlo',
        region: 'Oost Gelre',
        distance: '5 km',
        description: 'Slechts enkele minuten rijden van Groenlo. Uw Audi, VW, SEAT of Skoda is bij ons in vertrouwde handen.',
        metaDescription: "Autogarage voor Groenlo en omgeving. GP Auto's helpt met onderhoud en diagnose voor Audi, Volkswagen, SEAT en Skoda.",
        intro: 'Voor bestuurders uit Groenlo is GP Auto\'s dichtbij genoeg voor praktisch onderhoud, maar specialistisch genoeg voor merken waarbij diagnose en VAG-coderingen echt verschil maken.',
        whyChoose: [
            'Korte rit vanuit Groenlo, dus makkelijk te combineren met werk, boodschappen of een snelle afspraak.',
            'Sterk in storingen en onderhoud voor VAG-auto\'s waar merkkennis belangrijk is.',
            'U houdt grip op kosten doordat we helder uitleggen wat nodig is en waarom.',
        ],
        routeTip: 'Vanaf Groenlo rijdt u snel richting Lichtenvoorde. Voor een onderhoudsbeurt of storingscontrole is dit een efficiënte regionale keuze.',
        featuredServiceSlugs: ['diagnose-storing', 'remmen-wielophanging', 'onderhoud-service'],
        nearbyCitySlugs: ['lichtenvoorde', 'eibergen', 'borculo'],
        faqs: [
            {
                question: 'Is de afstand vanuit Groenlo klein genoeg voor een snelle afspraak?',
                answer: 'Ja. Groenlo ligt dichtbij genoeg om onderhoud of diagnose makkelijk in te plannen zonder veel reistijd.',
            },
            {
                question: 'Doen jullie ook kleinere reparaties voor klanten uit Groenlo?',
                answer: 'Ja. Denk aan remmen, storingsdiagnose en regulier onderhoud.',
            },
            {
                question: 'Kan ik vooraf telefonisch afstemmen wat slim is?',
                answer: 'Dat is juist verstandig. Dan kunnen we inschatten of het om onderhoud, diagnose of een combinatie daarvan gaat.',
            },
        ],
    },
    {
        slug: 'aalten',
        name: 'Aalten',
        region: 'Aalten',
        distance: '10 km',
        description: 'Vanuit Aalten bent u snel bij GP Auto\'s voor professioneel VAG onderhoud en diagnose.',
        metaDescription: "Autogarage voor Aalten: onderhoud en diagnose voor VAG-modellen bij GP Auto's in Lichtenvoorde.",
        intro: 'Komt u uit Aalten, dan zoekt u meestal een garage die snel bereikbaar is en die VAG-problemen niet alleen uitleest maar ook echt doorgrondt.',
        whyChoose: [
            'U bent vanuit Aalten snel in Lichtenvoorde, waardoor een afspraak weinig logistiek gedoe geeft.',
            'Onze aanpak is praktisch: eerst vaststellen wat er speelt, daarna pas repareren.',
            'Wij werken veel aan Audi, Volkswagen, SEAT en Skoda, dus de meeste platformen zijn bekend terrein.',
        ],
        routeTip: 'Vanuit Aalten is de rit kort genoeg voor een geplande onderhoudsbeurt of diagnose-afspraak zonder een halve dag kwijt te zijn.',
        featuredServiceSlugs: ['onderhoud-service', 'diagnose-storing', 'remmen-wielophanging'],
        nearbyCitySlugs: ['winterswijk', 'varsseveld', 'lichtenvoorde'],
        faqs: [
            {
                question: 'Heeft het zin om vanuit Aalten naar een specialist te rijden?',
                answer: 'Ja, vooral als u een VAG-auto heeft en waarde hecht aan correcte diagnose, onderhoud volgens voorschrift en heldere uitleg.',
            },
            {
                question: 'Kunnen jullie een diagnose combineren met onderhoud?',
                answer: 'Ja. Dat is vaak juist efficiënt, omdat we dan storingen en gepland onderhoud in één afspraak kunnen meenemen.',
            },
            {
                question: 'Is dit ook geschikt voor oudere VAG-modellen?',
                answer: 'Zeker. We werken niet alleen aan recente modellen, maar ook aan oudere voertuigen waar ervaring en logica belangrijk zijn.',
            },
        ],
    },
    {
        slug: 'winterswijk',
        name: 'Winterswijk',
        region: 'Winterswijk',
        distance: '15 km',
        description: 'Ook voor inwoners van Winterswijk zijn wij een VAG specialist in de regio. Premium service, eerlijke prijzen.',
        metaDescription: "Autogarage voor Winterswijk en de Achterhoek. GP Auto's verzorgt onderhoud, diagnose en coderingen voor Audi, Volkswagen, SEAT en Skoda.",
        intro: 'Bestuurders uit Winterswijk komen vaak voor precies werk: onderhoud dat klopt, diagnose die verder gaat dan foutcodes en een eerlijke inschatting van de volgende stap.',
        whyChoose: [
            'GP Auto\'s is dichtbij genoeg voor een praktische afspraak, maar gespecialiseerd genoeg om het merkgevoel te behouden.',
            'We leggen technische keuzes uit in normale taal, zodat u weet waar u aan toe bent.',
            'Voor VAG-rijders uit Winterswijk is het prettig dat onderhoud, diagnose en coderingen onder één dak zitten.',
        ],
        routeTip: 'Komt u uit Winterswijk, plan dan een afspraak wanneer het u uitkomt. De rit naar Lichtenvoorde is goed te doen voor een gerichte onderhoudsbeurt.',
        featuredServiceSlugs: ['onderhoud-service', 'software-chiptuning', 'diagnose-storing'],
        nearbyCitySlugs: ['aalten', 'eibergen', 'borculo'],
        faqs: [
            {
                question: 'Waarom zou ik vanuit Winterswijk naar Lichtenvoorde rijden?',
                answer: 'Omdat u dan profiteert van een lokale maar gespecialiseerde VAG-aanpak zonder de dealerprijs van een grote stad.',
            },
            {
                question: 'Kunnen jullie coderingen en regulier onderhoud combineren?',
                answer: 'Ja, dat kan vaak goed samen. Dat is handig als u toch al langs komt voor een onderhoudsbeurt.',
            },
            {
                question: 'Krijg ik vooraf een duidelijke inschatting?',
                answer: 'Ja, we streven naar een heldere uitleg over de mogelijke oorzaak, de vervolgstap en de prioriteit.',
            },
        ],
    },
    {
        slug: 'eibergen',
        name: 'Eibergen',
        region: 'Berkelland',
        distance: '12 km',
        description: 'Vanuit Eibergen eenvoudig te bereiken via de N18. Specialist in Audi, Volkswagen, SEAT en Skoda.',
        metaDescription: "Vanuit Eibergen naar GP Auto's in Lichtenvoorde voor onderhoud, diagnose en remmen. VAG-specialist aan de Galileïstraat 5. Bekijk de route of vraag een afspraak aan.",
        intro: 'Rijdt u vanuit Eibergen naar onze werkplaats? Geef bij uw aanvraag uw kenteken en de gewenste werkzaamheden door. Bij een storing helpt het als u beschrijft wanneer die optreedt en welk lampje u ziet.',
        whyChoose: [
            'Onderhoud volgens het schema van uw auto.',
            'We onderzoeken de oorzaak van een storing voordat we onderdelen adviseren.',
            'Voor geschikte VAG-modellen kunnen we ook instellingen aanpassen met VCDS.',
        ],
        routeTip: 'Via de N18 is de verbinding vanuit Eibergen overzichtelijk. Ideaal voor onderhoud, remcontrole of storingsdiagnose.',
        featuredServiceSlugs: ['diagnose-storing', 'remmen-wielophanging', 'onderhoud-service'],
        nearbyCitySlugs: ['groenlo', 'borculo', 'winterswijk'],
        faqs: [
            {
                question: 'Waar vind ik de garage als ik uit Eibergen kom?',
                answer: 'De werkplaats ligt aan de Galileïstraat 5 in Lichtenvoorde. Vanuit Eibergen kunt u via de N18 rijden. We werken uitsluitend op afspraak.',
            },
            {
                question: 'Doen jullie ook remmen en onderstelwerk?',
                answer: 'Ja, we controleren onder meer remblokken, remschijven, veren en schokdempers.',
            },
            {
                question: 'Kunnen jullie helpen bij een terugkerende storing?',
                answer: 'Ja. We vergelijken foutcodes met meetwaarden en uw beschrijving van de storing.',
            },
        ],
    },
    {
        slug: 'borculo',
        name: 'Borculo',
        region: 'Berkelland',
        distance: '15 km',
        description: 'Rijdt u vanuit Borculo? Wij staan voor u klaar met vakkundige VAG service en moderne diagnoseapparatuur.',
        metaDescription: "Autogarage voor Borculo met VAG-specialisme. GP Auto's verzorgt onderhoud, diagnose en coderen vanuit Lichtenvoorde.",
        intro: 'Vanuit Borculo kiezen klanten vaak voor een garage die zowel onderhoud als technische storingen aankan. Die combinatie maakt GP Auto\'s relevant voor dagelijkse en complexere vragen.',
        whyChoose: [
            'U heeft vanuit Borculo een haalbare rit naar een specialist die niet alleen uitleest, maar ook doorzoekt.',
            'We zijn sterk in onderhoud en diagnostiek voor VAG-modellen waar kennis van het platform belangrijk is.',
            'U krijgt een advies dat past bij de leeftijd, kilometerstand en gebruiksdoel van de auto.',
        ],
        routeTip: 'Voor Borculo is Lichtenvoorde een praktische regio-oplossing, zeker als u een onderhoudsbeurt of update wilt plannen.',
        featuredServiceSlugs: ['onderhoud-service', 'software-chiptuning', 'diagnose-storing'],
        nearbyCitySlugs: ['eibergen', 'groenlo', 'lichtenvoorde'],
        faqs: [
            {
                question: 'Is dit geschikt voor zakelijke rijders uit Borculo?',
                answer: 'Ja. Vooral wanneer planning, heldere uitleg en snel schakelen belangrijk zijn.',
            },
            {
                question: 'Kunnen jullie een onderhoudsadvies afstemmen op de kilometerstand?',
                answer: 'Ja. Dat doen we juist om te voorkomen dat u onnodige onderdelen laat vervangen.',
            },
            {
                question: 'Bieden jullie ook coderingen aan?',
                answer: 'Ja, voor geschikte VAG-modellen kunnen we comfortfuncties en instellingen via VAG-COM/VCDS coderen.',
            },
        ],
    },
    {
        slug: 'doetinchem',
        name: 'Doetinchem',
        region: 'Doetinchem',
        distance: '20 km',
        description: 'De grootste stad in de Achterhoek, op korte rijafstand van onze werkplaats. VAG expertise voor elke situatie.',
        metaDescription: "Autogarage voor Doetinchem en de Achterhoek. GP Auto's biedt VAG onderhoud, diagnose en coderen in Lichtenvoorde.",
        intro: 'Doetinchem heeft veel verkeer, veel kilometers en dus ook veel vraag naar een garage die snel kan schakelen zonder in te leveren op technische kwaliteit.',
        whyChoose: [
            'Voor bestuurders uit Doetinchem is GP Auto\'s een regionale specialist met korte lijnen en duidelijke communicatie.',
            'Bij VAG-auto\'s telt vaak meer dan alleen sleutelwerk; diagnose en merkspecifieke codering zijn belangrijk.',
            'U kunt onderhoud, coderen en storingscontrole combineren in één afspraak.',
        ],
        routeTip: 'Een rit vanuit Doetinchem is prima te plannen voor een onderhoudsbeurt of diagnose-afspraak, zeker als u vooraf belt.',
        featuredServiceSlugs: ['diagnose-storing', 'software-chiptuning', 'onderhoud-service'],
        nearbyCitySlugs: ['varsseveld', 'zelhem', 'aalten'],
        faqs: [
            {
                question: 'Is een specialist buiten Doetinchem de moeite waard?',
                answer: 'Ja, vooral als uw auto VAG-techniek heeft en u waarde hecht aan technische diepgang en eerlijke uitleg.',
            },
            {
                question: 'Kunnen jullie digitale storingen goed aanpakken?',
                answer: 'Ja. Moderne diagnose is juist een belangrijk deel van onze dagelijkse werkzaamheden.',
            },
            {
                question: 'Is het slim om onderhoud te combineren met coderen?',
                answer: 'Wanneer het technisch logisch is, wel. Dan voorkomt u dubbele afspraken en kunt u efficiënter plannen.',
            },
        ],
    },
    {
        slug: 'varsseveld',
        name: 'Varsseveld',
        region: 'Oude IJsselstreek',
        distance: '12 km',
        description: 'Vanuit Varsseveld bent u snel bij GP Auto\'s. Wij zijn uw vertrouwde partner voor VAG onderhoud.',
        metaDescription: "Autogarage voor Varsseveld. GP Auto's helpt met onderhoud, remmen en diagnose voor Audi, Volkswagen, SEAT en Skoda.",
        intro: 'Voor klanten uit Varsseveld draait het vaak om een garage die betrouwbaar is, snel kan schakelen en niet moeilijk doet over heldere uitleg of praktische planning.',
        whyChoose: [
            'De afstand vanuit Varsseveld is goed te doen voor onderhoud of een remcontrole.',
            'Onze werkplaats combineert praktische service met VAG-specifieke kennis.',
            'U krijgt een helder beeld van de prioriteiten, zodat de auto niet onnodig lang stilstaat.',
        ],
        routeTip: 'Varsseveld ligt gunstig genoeg om een afspraak in Lichtenvoorde eenvoudig te combineren met de rest van uw dag.',
        featuredServiceSlugs: ['remmen-wielophanging', 'diagnose-storing', 'onderhoud-service'],
        nearbyCitySlugs: ['doetinchem', 'aalten', 'lichtenvoorde'],
        faqs: [
            {
                question: 'Is GP Auto\'s vanuit Varsseveld goed bereikbaar?',
                answer: 'Ja. De rit is kort genoeg voor een geplande afspraak zonder veel tijd te verliezen.',
            },
            {
                question: 'Kunnen jullie een remcontrole doen als ik twijfel?',
                answer: 'Ja. Remmen en wielophanging zijn een belangrijk deel van onze service.',
            },
            {
                question: 'Helpen jullie ook bij storingen voor klanten uit Varsseveld?',
                answer: 'Ja. We controleren foutcodes, live data en technische symptomen gericht, zodat u weet wat direct aandacht vraagt en wat nog even kan wachten.',
            },
        ],
    },
    {
        slug: 'zelhem',
        name: 'Zelhem',
        region: 'Bronckhorst',
        distance: '18 km',
        description: 'Ook vanuit Zelhem bereikbaar voor premium autoservice. Specialist in het volledige VAG-gamma.',
        metaDescription: "Autogarage voor Zelhem en Bronckhorst. GP Auto's verzorgt VAG onderhoud, diagnose en remmen vanuit Lichtenvoorde.",
        intro: 'Vanuit Zelhem komen klanten vaak met de wens om een vaste garage te hebben die technische kennis combineert met duidelijke afspraken en een nuchtere aanpak.',
        whyChoose: [
            'U rijdt vanuit Zelhem naar een specialist die echt op VAG-techniek is ingericht.',
            'Onze aanpak is geschikt voor zowel regulier onderhoud als complexere storingen.',
            'We houden het gesprek praktisch, zodat u snel weet wat de beste vervolgstap is.',
        ],
        routeTip: 'Voor Zelhem is een geplande afspraak in Lichtenvoorde prima haalbaar, zeker wanneer u onderhoud of diagnose wilt combineren.',
        featuredServiceSlugs: ['onderhoud-service', 'diagnose-storing', 'remmen-wielophanging'],
        nearbyCitySlugs: ['doetinchem', 'varsseveld', 'borculo'],
        faqs: [
            {
                question: 'Waarom zou ik vanuit Zelhem naar een specialist rijden?',
                answer: 'Omdat specialistische kennis vaak belangrijker is dan de kortste afstand, vooral bij VAG-auto\'s met storingen of onderhoudsbehoefte.',
            },
            {
                question: 'Kunnen jullie onderhoud en diagnose tegelijk plannen?',
                answer: 'Ja, dat is vaak een slimme combinatie als u de auto toch al langs wilt brengen.',
            },
            {
                question: 'Helpen jullie ook bij onduidelijke meldingen op het dashboard?',
                answer: 'Ja. Dat is precies het soort werk waarbij een diagnosegerichte garage waarde toevoegt.',
            },
        ],
    },
];

// ============================================
// SERVICES - Core offerings
// ============================================
export const services: Service[] = [
    {
        slug: 'onderhoud-service',
        name: 'Onderhoud & Service',
        shortDescription: 'Periodiek onderhoud volgens fabrieksvoorschrift',
        longDescription: 'We volgen het onderhoudsschema van de fabrikant voor uw model, bouwjaar en kilometerstand. We bespreken welke onderdelen aan vervanging toe zijn en leggen vast wat we hebben gedaan.',
        metaDescription: "Onderhoud volgens het fabrieksschema bij GP Auto's in Lichtenvoorde. Alle merken welkom, met speciale aandacht voor Audi, Volkswagen, SEAT, Škoda en Cupra.",
        icon: '🔧',
        intro: 'Goed onderhoud voorkomt veel storingen. Bij VAG-auto\'s gaat het niet alleen om oliewissels, maar ook om diagnose, vervangmomenten en het totaalbeeld van de auto.',
        idealFor: [
            'U rijdt volgens fabrieksschema en wilt dat onderhoud netjes wordt uitgevoerd.',
            'U wilt een garage die uitleg geeft over wat echt nodig is.',
            'U zoekt onderhoud voor een moderne of juist oudere VAG-auto.',
        ],
        checklist: [
            'Vloeistoffen, filters en slijtagedelen.',
            'Controle van bekende VAG-aandachtspunten.',
            'Praktische terugkoppeling over wat nu verstandig is en wat later kan.',
        ],
        faqs: [
            {
                question: 'Blijft mijn fabrieksgarantie geldig bij onderhoud buiten de dealer?',
                answer: 'Ja, als het onderhoud op tijd en volgens de voorschriften van de fabrikant gebeurt en u dit kunt aantonen. Bewaar daarom de facturen met de uitgevoerde werkzaamheden. Voor een aanvullende of verlengde garantie kunnen andere voorwaarden gelden.',
            },
            {
                question: 'Welke onderdelen gebruiken jullie?',
                answer: 'We kiezen onderdelen die passen bij uw auto en het voorgeschreven onderhoud.',
            },
            {
                question: 'Is onderhoud ook zinvol bij een oudere auto?',
                answer: 'Zeker. Juist dan kan tijdig onderhoud grotere reparaties helpen voorkomen.',
            },
        ],
        relatedServiceSlugs: ['diagnose-storing', 'software-chiptuning', 'remmen-wielophanging'],
    },
    {
        slug: 'apk-keuring',
        name: 'APK-keuring',
        shortDescription: 'APK op afspraak, met duidelijke uitleg over de uitslag',
        longDescription: 'De APK controleert of uw auto veilig en milieuverantwoord de weg op kan. Komt er iets uit de keuring, dan leggen we uit wat er nodig is en overleggen we voordat we iets repareren.',
        metaDescription: "APK-keuring in Lichtenvoorde op afspraak bij GP Auto's. Alle merken welkom. Duidelijke uitleg over de uitslag en overleg voordat we iets repareren.",
        icon: '✅',
        intro: 'Vanaf twee maanden voor de vervaldatum kunt u laten keuren zonder dat die datum verschuift. Zo hoeft u niet tot het laatste moment te wachten.',
        idealFor: [
            'Uw APK verloopt binnenkort.',
            'U wilt de APK combineren met een onderhoudsbeurt.',
            'U wilt weten waar u aan toe bent voordat er iets wordt gerepareerd.',
        ],
        checklist: [
            'Remmen, wielophanging, schokdempers en stuurinrichting.',
            'Banden, verlichting en carrosserie.',
            'Uitstoot, kilometerstand en voertuiggegevens.',
        ],
        faqs: [
            {
                question: 'Hoe vroeg kan ik de APK laten doen?',
                answer: 'Vanaf twee maanden voor de vervaldatum. De oude vervaldatum blijft dan het uitgangspunt voor de nieuwe, dus u verliest geen tijd.',
            },
            {
                question: 'Hoe vaak moet mijn auto APK gekeurd worden?',
                answer: 'Een benzineauto of elektrische auto moet voor het eerst na vier jaar, daarna twee keer om de twee jaar en vanaf acht jaar elk jaar. Een auto op diesel of gas moet voor het eerst na drie jaar en daarna elk jaar. Voor auto\'s van 30 jaar en ouder gelden andere termijnen.',
            },
            {
                question: 'Kan ik de APK combineren met onderhoud?',
                answer: 'Ja. Geef het door bij uw aanvraag, dan houden we er rekening mee in de planning.',
            },
        ],
        relatedServiceSlugs: ['onderhoud-service', 'remmen-wielophanging', 'diagnose-storing'],
    },
    {
        slug: 'diagnose-storing',
        name: 'Diagnose & Storing',
        shortDescription: 'Accurate storingsdiagnose met merkspecifieke apparatuur',
        longDescription: 'Moderne voertuigen vereisen specialistische diagnoseapparatuur. Met VCDS/ODIS en een logische aanpak lezen wij storingen uit, controleren we de oorzaak en vermijden we onnodige onderdelenwissels.',
        metaDescription: "Storingslampje aan? GP Auto's in Lichtenvoorde onderzoekt foutcodes en meetwaarden. VAG-specialist. Vraag met uw kenteken wat er voor uw auto mogelijk is.",
        icon: '🔍',
        intro: 'Een storing uitlezen is makkelijk. De oorzaak vinden is het werk. Daarom combineren we codes, live data en technische ervaring.',
        idealFor: [
            'Er brandt een lampje op het dashboard.',
            'De storing komt en gaat of is lastig reproduceerbaar.',
            'U wilt zekerheid voordat er onderdelen worden vervangen.',
        ],
        checklist: [
            'Uitlezen met VCDS/ODIS waar passend.',
            'Controle van oorzaak, context en mogelijke vervolgschade.',
            'Gericht advies over reparatie of vervolgonderzoek.',
        ],
        faqs: [
            {
                question: 'Is een foutcode altijd de echte oorzaak?',
                answer: 'Nee. Een foutcode is een aanwijzing, geen eindconclusie. Daarom kijken we verder dan alleen uitlezen.',
            },
            {
                question: 'Kunnen jullie helpen bij terugkerende storingen?',
                answer: 'Ja, juist dan is een gestructureerde diagnose het belangrijkst.',
            },
            {
                question: 'Is deze service vooral voor recente auto\'s?',
                answer: 'Nee. Ook oudere VAG-modellen profiteren van goede diagnose en technische ervaring.',
            },
        ],
        relatedServiceSlugs: ['onderhoud-service', 'software-chiptuning', 'remmen-wielophanging'],
    },
    {
        slug: 'remmen-wielophanging',
        name: 'Remmen & Wielophanging',
        shortDescription: 'Remmen, schokdempers en wielophanging',
        longDescription: 'Uw veiligheid staat voorop. Wij vervangen remschijven, remblokken, schokdempers en wielophangingsonderdelen met hoogwaardige componenten en kijken direct naar de oorzaak van slijtage.',
        metaDescription: "Remmen en wielophanging in Lichtenvoorde. GP Auto's controleert, adviseert en vervangt slijtagedelen voor veilige VAG-auto's.",
        icon: '🛞',
        intro: 'Kloppende remmen en een strak onderstel zijn geen luxe. Trillingen, geluid of afwijkend rijgedrag zijn vaak signalen dat er iets onder de auto speelt.',
        idealFor: [
            'U hoort remgeluid of voelt trillingen bij remmen.',
            'De auto trekt scheef of voelt minder strak aan.',
            'U wilt slijtage van remmen of onderstel tijdig aanpakken.',
        ],
        checklist: [
            'Remschijven, remblokken en bijbehorende componenten.',
            'Schokdempers, veren en speling in het onderstel.',
            'Controle van rijgedrag en veiligheidsrelevante onderdelen.',
        ],
        faqs: [
            {
                question: 'Vervangen jullie alleen wat echt versleten is?',
                answer: 'Ja. We kijken eerst naar de technische noodzaak voordat we onderdelen adviseren.',
            },
            {
                question: 'Kunnen remklachten ook door iets anders komen?',
                answer: 'Zeker. Daarom kijken we breder dan alleen het zichtbare remdeel.',
            },
            {
                question: 'Is wielophanging belangrijk voor comfort en veiligheid?',
                answer: 'Ja. Slijtage daar beïnvloedt direct stuurgevoel, stabiliteit en bandenslijtage.',
            },
        ],
        relatedServiceSlugs: ['diagnose-storing', 'onderhoud-service', 'software-chiptuning'],
    },
    {
        slug: 'software-chiptuning',
        name: 'Coderen',
        shortDescription: 'VAG-COM/VCDS coderingen en functie-aanpassingen',
        longDescription: 'Met VAG-COM/VCDS kunnen we bij geschikte Audi, Volkswagen, SEAT en Skoda modellen functies activeren, instellingen aanpassen en comfortopties netjes configureren.',
        metaDescription: "Coderen in Lichtenvoorde voor geschikte VAG-auto's. GP Auto's helpt met VAG-COM/VCDS functie-aanpassingen voor Audi, Volkswagen, SEAT en Skoda.",
        icon: '⚡',
        intro: 'Veel VAG-modellen hebben functies die via codering kunnen worden ingesteld of geactiveerd. We kijken per auto wat mogelijk en verstandig is.',
        idealFor: [
            'U wilt comfortfuncties laten activeren waar uw auto technisch op voorbereid is.',
            'U zoekt hulp met VAG-COM/VCDS instellingen zonder giswerk.',
            'U wilt weten wat voor uw specifieke Audi, Volkswagen, SEAT of Skoda mogelijk is.',
        ],
        checklist: [
            'Controle van voertuig, uitvoering en beschikbare modules.',
            'Bespreking van gewenste functies en technische haalbaarheid.',
            'Heldere uitleg over wat is aangepast en wat u kunt verwachten.',
        ],
        faqs: [
            {
                question: 'Kunnen jullie elke functie activeren?',
                answer: 'Nee. Dat hangt af van uitvoering, modules en aanwezige hardware. We controleren eerst wat technisch mogelijk is.',
            },
            {
                question: 'Werken jullie met VAG-COM of VCDS?',
                answer: 'Ja. Voor geschikte VAG-modellen gebruiken we merkspecifieke diagnose- en coderingstools.',
            },
            {
                question: 'Doen jullie chiptuning?',
                answer: 'Nee. Deze dienst gaat om coderen en functie-aanpassingen, niet om vermogenssoftware of tuning.',
            },
        ],
        relatedServiceSlugs: ['diagnose-storing', 'onderhoud-service', 'remmen-wielophanging'],
    },
];

// ============================================
// VAG BRANDS - Specialist pages
// ============================================
export const vagBrands: VagBrand[] = [
    {
        slug: 'audi',
        name: 'Audi',
        tagline: 'Vorsprung durch Technik',
        description: 'Als Audi specialist kennen wij elk model van binnen en van buiten. Van de A1 tot de Q7, van de klassieke 80 tot de moderne e-tron. Wij onderhouden uw Audi met dezelfde precisie als de dealer, maar tegen eerlijkere prijzen.',
    },
    {
        slug: 'volkswagen',
        name: 'Volkswagen',
        tagline: 'Das Auto',
        description: 'Volkswagen is het hart van het VAG-concern en vormt de basis van onze expertise. Golf, Polo, Passat, Tiguan of T-Roc - wij kennen ze allemaal. Vakkundige service voor elke VW.',
    },
    {
        slug: 'seat',
        name: 'SEAT',
        tagline: 'Enjoy Engineering',
        description: 'Het Spaanse temperament met Duitse techniek. SEAT deelt zijn platform met Volkswagen en Audi, dus is technisch bekend terrein voor ons. Leon, Ibiza, Ateca - wij zorgen ervoor.',
    },
    {
        slug: 'skoda',
        name: 'Škoda',
        tagline: 'Simply Clever',
        description: 'Škoda biedt uitstekende waar voor uw geld en deelt de betrouwbare VAG-techniek. Octavia, Superb, Kodiaq of Fabia - dezelfde kwaliteit service als bij de dealer, zonder de dealerprijs.',
    },
];

// Helper functions
export function getCityBySlug(slug: string): City | undefined {
    return cities.find((city) => city.slug === slug);
}

export function getServiceBySlug(slug: string): Service | undefined {
    return services.find((service) => service.slug === slug);
}

export function getVagBrandBySlug(slug: string): VagBrand | undefined {
    return vagBrands.find((brand) => brand.slug === slug);
}
