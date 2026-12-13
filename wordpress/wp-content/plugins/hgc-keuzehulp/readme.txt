=== HGC - Interne WebsiteTechniek ===
Contributors: hollandschegolfclub
Tags: golf, calculator, speelrecht, credits
Requires at least: 6.0
Requires PHP: 7.4
Stable tag: 2.9.7
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Adviseert het best passende speelrecht op basis van rondes op grote en kleine golfbanen.

== Installatie ==

1. Upload `hgc-keuzehulp.zip` via Plugins > Nieuwe plugin > Plugin uploaden.
2. Activeer HGC - Interne WebsiteTechniek.
3. Plaats `[hgc_calculator]` om de gekozen HGC-speelrechtkeuzehulp direct te tonen.

De alternatieve shortcode `[hgc_rekentool]` werkt eveneens.

Beheer banen, creditwaarden, pakketten, voordelen en links via
Instellingen > HGC Interne WebsiteTechniek.

== GitHub-updates ==

De plugin controleert de nieuwste publieke GitHub Release van:
https://github.com/HollandscheGolfclub/Credit-Reken-Tool

Een release moet een bestand met exact deze naam bevatten:
`hgc-keuzehulp.zip`

De meegeleverde GitHub Actions-workflow bouwt en publiceert dat bestand automatisch bij een tag zoals `v1.0.1`.

== Changelog ==

= 2.9.7 =
* Mobiel: het stapnummer ("01") brak in twee regels en de kop ernaast schoof scheef. Op een telefoon staat het nummer nu boven de kop.
* Koppen in de keuzehulp krijgen geen bovenmarge meer van het thema.

= 2.9.6 =
* Mobiel: ook het introblok boven de keuzehulp ("Welk speelrecht past bij jouw golfjaar?") staat gecentreerd; alle brede blokgroepen op de keuzehulppagina worden rechtgezet. Op een telefoon minder binnenruimte en een kleinere kop, zodat woorden niet halverwege afbreken.

= 2.9.5 =
* Mobiel: de keuzehulp staat weer gecentreerd. Het thema (Kadence) gaf de brede blokgroep om de keuzehulp negatieve marges én 100% breedte, waardoor alles naar links schoof met rechts een gat.
* Mobiel: de schakelaar "Zonder/Met handicapregistratie" past binnen de kaart; logo en stap staan boven de titel; kleine kaarttekst houdt zijn maat ondanks het thema.

= 2.9.4 =
* Mobiel: de keuzekaarten (bv. Shortgolf) zijn weer leesbaar. Een thema-afkapping van tekst ("…") liet regels over elkaar heen lopen; die wordt nu binnen de keuzehulp uitgeschakeld. Kaarten zijn op smalle telefoons ook breder.
* De zwevende knop "Tafel boeken" verschijnt niet meer op een pagina met de keuzehulp.

= 2.9.3 =
* Prijs per ronde staat nu als zin in het advies: "Dit komt neer op € … per ronde." (ook per baan in de vergelijkingskaarten).

= 2.9.2 =
* De rol Vertrouwenspersoon krijgt een eigen menu-item "Keuzehulp" en kan daar alle keuzehulpinstellingen beheren (tarieven, pakketten, golfbanen, voordelen). Restaurant, pluginupdates en bestandsbeheer blijven alleen voor beheerders.
* Advies per mail is voorlopig alleen voor beheerders zichtbaar (HGC_Advies_Mail::BEHEER_CAP).
* Rollen uitbreidbaar via de filter hgc_keuzehulp_beheerrollen.

= 2.9.1 =
* Vaste disclaimer onderaan de keuzehulp: de keuzehulp is ondersteuning bij de keuze, aan de uitkomsten kunnen geen rechten worden ontleend en de Hollandsche Golfclub is niet aansprakelijk voor onjuistheden of de gevolgen van de keuze.

= 2.9.0 =
* Nieuwe adviesregel (ladderregel): een groter speelrecht wordt pas geadviseerd zodra de benodigde credits, tegen de prijs per credit van het huidige speelrecht, meer kosten dan het volgende speelrecht. Voorbeeld: 60 credits kost € 1.070, dus € 17,83 per credit; 120 credits (€ 1.495) wordt rendabel vanaf 1.495 / 17,83 = 83,8 credits. Op een baan met 0,9 credit per ronde (bijv. Almkreek) is dat vanaf 94 rondes.
* Omslagpunten HGC-speelrecht in credits: 20 → 60 vanaf 42,8; 60 → 120 vanaf 83,8; 120 → 200 vanaf 144,1. Shortgolf: 20 → 60 vanaf 45,7; 60 → 120 vanaf 73,4. Lokale speelrechten op dezelfde manier in rondes.
* De routes "kleiner speelrecht + rest op greenfee" en "hetzelfde speelrecht opnieuw kopen" vervallen, en daarmee de dubbele adviezenkaart. Dekt het speelrecht niet alle rondes, dan staat de standaardtekst eronder en het grotere speelrecht als alternatief.
* Handicapregistratie en LoyalTee worden vergeleken met de prijs van het speelrecht volgens de ladderregel (credits boven het pakket tellen mee tegen de prijs per credit van dat pakket).

= 2.8.0 =
* Nieuw: advies per mail. Onder het advies vult de bezoeker zijn e-mailadres in (en eventueel een voornaam). Met een apart vinkje, standaard uit, kiest hij ook voor opvolgmails. De aanvraag gaat naar HGC Connect (Marketing › Keuzehulp); Connect bepaalt wanneer welke mail gaat en verstuurt via Laposta. WordPress verstuurt zelf geen mail.
* Het advies in de mail bouwt de plugin zelf op uit de eigen prijzen; de browser stuurt alleen de invoer en welk speelrecht het advies was. Zo kan niemand via het formulier eigen tekst laten mailen.
* De link in de mail opent de keuzehulp met dezelfde invoer en toont meteen het advies, met de prijzen van dat moment.
* Is Connect even niet bereikbaar, dan bewaart de plugin de aanvraag en probeert het tot vijf keer opnieuw.
* Persoonlijke opvolging: wie het vinkje voor opvolgmails aanzet, krijgt een willekeurige volgcode in een cookie (60 dagen). Een klein script op elke pagina meldt dan de bekeken pagina's (adres zonder campagnecodes, en titel) aan Connect, zodat de opvolgmail kan ingaan op bijvoorbeeld het golfpark of Toptracer-arrangement dat iemand bekeek. Zonder vinkje is er geen volgcode en wordt er niets gevolgd. De volgcode zit ook in de links in de mail (en verdwijnt daarna uit de adresbalk); met ?hgc_kh=uit stopt het volgen in die browser. Vermeld dit in de privacyverklaring.
* Instellen onder Instellingen › HGC Interne WebsiteTechniek › Advies per mail: aan/uit (standaard uit), de URL van de Connect-functie, de sleutel (KEUZEHULP_KEY) en de teksten. Met de testknop gaat een testaanvraag naar je eigen e-mailadres.

= 2.7.1 =
* Rekenfout opgelost: een speelrecht dat niet alle rondes dekt, kon het advies winnen terwijl de rest van de rondes niet werd meegeteld. Bij De Breuninkhof en Land van Thorn met daluren werd zo bij elk aantal vanaf 21 rondes "20 rondes daluren" geadviseerd. De vervolgaankopen tellen nu altijd mee, of het tekort wordt met greenfee beprijsd.
* Jeugd rekent het tekort na het jeugdspeelrecht af tegen het jeugdgreenfeetarief (EUR 12,50) in plaats van het gereduceerde tarief voor volwassenen, en kan dat tekort ook op de kleine baan bijspelen.
* Bij een lokaal speelrecht dat je stapsgewijs bijkoopt, staat in de kop en bij de prijs "rondes" in plaats van "credits".

= 2.7.0 =
* Tarieven 2027 (vanaf 1 maart 2027) als standaard: speelrechten, Shortgolf, jeugd, lokale speelrechten De Breuninkhof en Land van Thorn (ook daluren) en de greenfees per golfpark. Opgeslagen instellingen van een eerder jaar krijgen bij het laden automatisch de speelrechtprijzen en greenfees van 2027; handmatig toegevoegde banen en overige instellingen blijven staan.
* Golfpark De Purmer is uit de keuzehulp verwijderd, ook uit opgeslagen instellingen.
* Lokale speelrechten tellen in rondes in plaats van credits, in de naam, de uitleg en de voordelen. De prijzen van lokale speelrechten komen altijd uit de plugin, zodat een eerder opgeslagen kopie ze niet meer overschrijft.
* Eén standaardtekst als het speelrecht niet alle rondes dekt ("Voor je keuze heb je … credits nodig …"), overal gelijk. De losse teksten over resterende rondes op greenfee zijn vervallen. Een gedeeltelijk dekkend speelrecht staat niet meer als "Verwachte kosten per jaar".
* De afweging welk speelrecht geadviseerd wordt, is ongewijzigd; die volgt na overleg met de coördinatoren.
* Bij de overstap naar een groter speelrecht staat een vaste tekst met de prijs per credit (of per ronde bij lokaal); vanaf LoyalTee of handicapregistratie ook de introductie van flightgenoten en de dalurenvariant. Op de kaart "Speel je misschien vaker dan je nu opgaf?" staat geen prijs per ronde meer.
* Het aantal rondes staat bij openen en na opnieuw beginnen op 0, zodat niemand per ongeluk een vooraf ingevuld aantal overneemt.

= 2.6.10 =
* Een standaardbaan die je onder Golfbanen verwijdert, blijft nu weg. De plugin vulde bij het laden elke standaardbaan aan die niet in de opgeslagen instellingen stond, waardoor een verwijderde baan (zoals De Purmer) na het opslaan meteen terugkwam. Banen die een latere update toevoegt, verschijnen nog steeds vanzelf.
* Golfpark Reymerswael staat in de standaardinstellingen op 9 holes in plaats van 12. Een site met opgeslagen instellingen houdt zijn eigen waarde; pas die aan onder Golfbanen.

= 2.6.9 =
* De prijs per ronde gaat weer uit van de rondes die je speelt, niet van de omvang van het pakket. Wie 100 rondes speelt met een speelrecht van 120 credits, ziet de prijs gedeeld door 100 in plaats van door 120: dat is wat een ronde je werkelijk kost. Dekt een speelrecht niet al je rondes, dan blijft de prijs verdeeld over de rondes die het wel dekt. Koop je hetzelfde speelrecht meerdere keren, dan telt het totaal van alle aankopen mee. Dit draait de wijziging uit 2.5.0 terug.

= 2.6.8 =
* De knop van [hgc_restaurant_knop] is oranje geworden, met een kalendericoon ervoor en een ruimere maat, zodat hij in een tekst duidelijker als oproep leest. De accentkleur van het reserveerscherm zelf verandert niet mee.
* De omvang van die knop is per plaatsing in te stellen met grootte="klein" of grootte="groot"; zonder die opgave krijg je de normale maat.

= 2.6.7 =
* Wie vandaag (of binnen de vooraf-grens van 24 uur) een dag kiest, ziet nu altijd de melding dat reserveren alleen telefonisch kan, met het telefoonnummer van het restaurant. Voorheen hing die melding af van een signaal uit Connect en bleef het bij "Geen tijden beschikbaar" als dat ontbrak. Ook op de eerste boekbare dag staat de bel-regel boven de tijden, voor wie eerder op die dag wil komen.

= 2.6.6 =
* De zwevende "Tafel boeken"-knop viel op mobiel samen met de chatbubbel in dezelfde hoek. Op desktop stond de knop al hoger om die bubbel te ontwijken, maar de mobiele regel zette hem terug naar de onderrand. De knop staat nu ook op mobiel boven de bubbel, zodat allebei zichtbaar en aanklikbaar blijven.

= 2.6.5 =
* Nieuwe shortcode `[hgc_restaurant_knop]`: alleen een knop die het reserveerscherm opent, voor midden in een tekst of in de header van een parkpagina. Zonder `park` leidt de knop het park af uit de URL, zodat een gedeelde parkheader op elk park het juiste restaurant toont en op parken zonder restaurant niets laat zien. Met `park="almkreek"` zet je hem vast en met `label="..."` geef je hem een eigen opschrift.
* De reserveerknop wordt voortaan zelf in de knoppenbalk van de parkheader gezet, tussen de knoppen die er al staan en met hun opmaak. De header hoeft daarvoor niet aangepast te worden. De knop komt voor de chatknop, zodat die de laatste van de rij blijft, en staat ook in het uitschuifmenu op mobiel. Uit te zetten met een vinkje bij Restaurant reserveren.
* Het reserveerscherm kwam op mobiel achter de chatwidget terecht. Het scherm hing in de widget zelf, waardoor een omliggend thema-element met bijvoorbeeld een transform het opsloot in een eigen stapelcontext en de z-index niet verder reikte dan dat blokje. Het scherm hangt nu los in de pagina en komt overal bovenop.
* In de balk onderin het reserveerscherm werd "2 personen" tot een paar tekens breed geperst en viel het over vier regels. De samenvatting houdt nu haar eigen breedte; past de knop er niet naast, dan zakt die naar een eigen regel.

= 2.6.4 =
* Online reserveren kan tot 24 uur van tevoren (instelbaar in Connect); voor eerdere tijden toont de widget het telefoonnummer van het restaurant.
* De widget opent op de eerste dag die nog online te boeken is.
* Nieuw: zwevende "Tafel boeken"-knop op de plek van het webshop-winkelmandje, per pagina in te stellen of met [hgc_tafelknop park="…"].

= 2.6.3 =
* De bezoeker vult voortaan voornaam en achternaam apart in; ze gaan samengevoegd als één naam naar Connect.
* Telefoonnummer is nu een verplicht veld, ook bij het wijzigen van een reservering.
* Het nieuwsbriefvinkje spreekt alleen nog over nieuws, niet meer over aanbiedingen.

= 2.6.2 =
* Het verplichte vinkje verwijst nu naar de huisregels in plaats van naar de algemene voorwaarden, met een link naar de pagina op de website. Het bijbehorende beheerveld heet daarom ook Huisregels.
* Klikken op "privacyverklaring" bracht de bezoeker terug naar het beginscherm wanneer er geen URL was ingesteld: er stond dan een lege link. Zonder ingevulde URL blijven huisregels en privacyverklaring nu gewoon tekst, en met een URL openen ze in een nieuw tabblad.
* De akkoordtekst stond met te veel ruimte tussen de woorden, onder meer voor de punt. Het label is een flexbox, waardoor elk los stuk tekst en elke link die tussenruimte kreeg; de zin staat nu als geheel in de opmaak.
* De tekst die de bezoeker in het formulier invult was licht: themastijlen overschreven de kleur van de plugin. Invoervelden, keuzelijsten en placeholders houden nu hun eigen kleur.
* In de samenvatting "Jouw reservering" stond "2 persoonen"; dat is nu "2 personen".

= 2.6.1 =
* De logobalk boven het reserverings- en aanmeldformulier is vervallen; de kaart begint nu meteen met de kop en de naam van het park. De parklogo's op de locatiekiezer blijven staan.
* Het grasje linksonder is vervallen. De voetregel met adres en telefoonnummer gebruikt nu de volle breedte.
* De regel "Je krijgt een bevestiging per e-mail met een link om te wijzigen of te annuleren" staat niet meer in de zijbalk.

= 2.6.0 =
* Onder het reserveringsformulier staan nu twee vinkjes: akkoord met de algemene voorwaarden en de privacyverklaring (verplicht), en aanmelden voor de nieuwsbrief (vrijwillig, standaard uit). Beide worden bij de reservering opgeslagen in Connect, zodat daar vastligt waarmee de gast akkoord ging en wie de nieuwsbrief wil.
* Twee nieuwe instellingen bij Restaurant reserveren: de URL van de algemene voorwaarden en het e-mailadres voor grote groepen.
* Gezelschappen die groter zijn dan online geboekt kan worden, worden nu naar sales@hollandschegolfclub.nl verwezen in plaats van naar het telefoonnummer.
* Het grasje linksonder sluit weer aan op de hoek van de kaart, en de logo's in de kopbalk staan strakker: de witte achtergrond van de aangeleverde JPG-bestanden valt niet langer als grijzig kader op.

= 2.5.0 =
* De prijs per ronde op de adviespagina heet nu ook zo, en rekent ook zo. Het bedrag werd eerder over de credits gespreid die je nodig had; nu altijd over de credits die je koopt. Bij 60 credits op De Loonsche Duynen staat er dus 17,17 euro per ronde, de prijs van een ronde, in plaats van een bedrag waarin ook de credits zaten die je niet opmaakt.
* Liggen twee speelrechten dicht bij elkaar, dan staat op beide kaarten de prijs per ronde. Zonder dat getal waren twee pakketten van verschillende omvang niet te vergelijken: het grotere pakket kost meer, maar per ronde vaak minder.
* De toelichting op die kaarten volgt nu de schakelaar voor handicapregistratie. Stond die op "zonder", dan verscheen er toch tekst over gratis rondes uit de registratie.
* Het advies om aan te vullen met een tweede speelrecht is vervallen.

= 2.4.3 =
* De instellingenpagina opent nu met een overzicht van de modules: twee kaarten voor de onderdelen die op de website staan (de speelrechtkeuzehulp en het restaurant/evenementgedeelte) met daarbij de bijbehorende shortcodes, en daaronder tegels naar Algemeen, Golfbanen, Bestandsbeheer en Updates. De shortcode voor het reserveringsformulier vult de eerste ingestelde locatie automatisch in, zodat hij direct te kopieren is.
* Het beheerscherm heeft een kopbalk met het clublogo gekregen en volgt nu de huisstijl van de keuzehulp op de website: dezelfde merkkleuren en Montserrat op de koppen, met de limegroene lijn uit het logo als terugkerend element bij de instellingengroepen en de opslaanbalk. De grijstinten en formuliervelden van WordPress blijven ongewijzigd.
* Meldingen als "de instellingen zijn opgeslagen" verschijnen nu onder de kopbalk in plaats van er middenin.

= 2.4.2 =
* De kaart met extra speelruimte onderbouwt zich nu correct. Dekt het geadviseerde speelrecht de opgegeven rondes al, dan meldt de kaart hoeveel credits speelruimte er bovenop komen; eerder stond er dat het grotere speelrecht de rondes "volledig in plaats van een deel" dekt, wat in dat geval niet klopte.
* Bij een route die de rondes niet helemaal dekt, noemt de kaart nu het aantal gedekte rondes en dat de resterende rondes per ronde worden afgerekend of met een aanvullend speelrecht. Die tekst sprak de toelichting eronder tegen door te melden dat je alleen de credits koopt die je nodig hebt. Bij het bedrag staat er nu bij dat de greenfee erbij komt, zodat de twee kaarten naast elkaar eerlijk te vergelijken zijn.
* Het voorstel om bij te kopen noemt nu het kleinste speelrecht dat het resterende tekort dekt, in plaats van nog een speelrecht van dezelfde omvang. Bij een paar resterende rondes werd zo een tweede groot speelrecht voorgesteld.

= 2.4.1 =
* Tekst "vrije rondes" is overal "gratis rondes" geworden, voor eenduidige taal rond kosteloze rondes.
* Het voorbehoud bij Golfpark Maastricht International en Golfpark Reymerswael is herschreven naar de exacte, door de club aangeleverde tekst over de lussen op die banen.

= 2.4.0 =
* Optionele server-naar-server HMAC-ondertekening richting Connect (Client-ID + HMAC-secret, in te stellen bij Instellingen → HGC Interne WebsiteTechniek → Restaurant reserveren): elk verzoek krijgt X-Client-ID/X-Timestamp/X-Nonce/X-Signature-headers zodat de backend kan controleren dat het echt van deze site komt. Het secret wordt alleen server-side gebruikt en bereikt de browser nooit; zonder ingevulde waarden blijft de plugin exact als voorheen werken.
* Elke reservering/aanmelding krijgt een idempotency-key mee, zodat een dubbelklik of een automatische fetch-retry niet per ongeluk een tweede boeking aanmaakt.

= 2.3.2 =
* Beveiligingsverharding van de reserverings-/aanmeldingsproxy: allowlist voor toegestane acties, striktere invoervalidatie (datum/tijd-formaat, e-mailadres, aantal personen, lengtebegrenzing op ID's en antwoorden), een echte server-side honeypotcontrole, gelaagde rate limiting (per IP en per e-mailadres, met een aparte limiet voor wijzigen/annuleren en voor het opzoeken van reserveringen), verplichte HTTPS naar Connect, en serverside logging van fouten/misbruik zonder gevoelige details naar de bezoeker te sturen.

= 2.3.1 =
* Lettertype van de keuzehulp is Montserrat geworden (in plaats van Poppins), zodat dit aansluit bij de huisstijl van hollandschegolfclub.nl.
* De grootste koptekst-formaten (hero-titel en resultaattitel) zijn iets rustiger gemaakt, in lijn met de kopgroottes die de site zelf gebruikt.

= 2.3.0 =
* Nieuw: evenementaanmeldingen (bv. een wildavond) via de shortcode `[hgc_event_aanmelden event="wildavond-2026"]` of het blok "HGC Event Aanmelden", met dezelfde Connect-koppeling als tafelreserveren.
* Het reserverings- en aanmeldformulier toont nu ook aanvullende vragen die in Connect zijn samengesteld (formulierbuilder), naast de vaste velden.
* Een standaard evenementcode is instelbaar op de bestaande restaurantinstellingenpagina.

= 2.2.4 =
* De instellingenpagina heet nu HGC Interne WebsiteTechniek in de paginatitel, het WordPress-zijmenu en beheerdersmeldingen.
* Jeugdgreenfee en het aantal gratis handicaprondes zijn nu rechtstreeks instelbaar.
* LoyalTee-lidmaatschapsprijs, greenfeekorting en ballentegoed zijn nu rechtstreeks instelbaar en worden opgeslagen voor de keuzehulpberekening.
* De beheerbare links zijn uitgebreid met LoyalTee en de pagina met greenfeeprijzen.

= 2.2.3 =
* De groene vulling van de rondesliders loopt nu exact door tot onder het midden van het schuifbolletje, zonder zichtbaar leeg stukje. Het oorspronkelijke bolletje met witte rand is hersteld.

= 2.2.2 =
* De sliders gebruiken nu overal de HGC-accentkleur #96c11f. De gevulde balk sluit zonder witte onderbreking aan op het schuifbolletje, ook in Firefox.

= 2.2.1 =
* Bij gedeeltelijke dekking worden de gratis rondes uit handicapregistratie nu afgetrokken van de resterende greenfeerondes. Bij 31 rondes Westerpark en een speelrecht van 20 credits wisselt de uitleg daardoor correct van 11 rondes zonder handicapregistratie naar 9 rondes met handicapregistratie.

= 2.2.0 =
* Nieuwe shortcode `[hgc_restaurant_kiezer]` en Gutenberg-blok "HGC Restaurantkiezer" tonen alle ingestelde restaurantlocaties in een doorzoekbare, mobiele kaartweergave. Na de keuze wordt alleen het reserveringsscherm van die locatie geladen en kan de bezoeker eenvoudig terug naar de locatielijst.

= 2.1.1 =
* In het instellingenpaneel staat nu een onderdeel Pluginupdates met een knop om GitHub onmiddellijk opnieuw te controleren. Als een nieuwere release beschikbaar is, verschijnt direct een beveiligde knop om de plugin bij te werken.

= 2.1.0 =
* Het restaurantbeheer staat nu helemaal onderaan de instellingenpagina en ondersteunt een onbeperkt aantal afzonderlijke restaurantlocaties met elk een eigen parkcode, naam, parklogo, telefoonnummer, adres en openingstijden.
* Bestaande restaurantinstellingen worden automatisch als eerste locatie overgenomen. De shortcode en het Gutenberg-blok kiezen het juiste locatieprofiel; meerdere restaurantwidgets op één pagina kunnen ieder hun eigen branding gebruiken.
* Restaurantlocaties zijn doorzoekbaar en inklapbaar, met een live teller en dubbele-parkcodecontrole. De Gutenberg-editor toont de ingestelde locaties in een keuzelijst.
* De vier pakketgroepen zijn inklapbaar en tonen in het overzicht hun aantal pakketten en creditbereik. Toevoegen focust direct het nieuwe pakket; verwijderen vraagt om bevestiging; op mobiel worden pakketrijen als leesbare kaarten getoond.
* Bovenaan het beheer staat een compacte navigatie naar algemeen, pakketten, golfbanen, voordelen en restaurant.

= 2.0.5 =
* Het officiële HGC-schaapje vervangt het standaard grijze stekkericoon in de WordPress-updatekaart en het scherm met plugininformatie.

= 2.0.4 =
* Bij een voorbehoud per golfpark is nu instelbaar of de melding geldt voor de grote baan, de kleine baan of beide. Bestaande eigen meldingen zonder deze instelling blijven voor beide baantypen zichtbaar.
* Het banenbeheer is overzichtelijker met zoeken op naam, plaats of ID, filters voor baantype en meldingen, een resultaataantal en inklapbare baankaarten.

= 2.0.3 =
* Bugfix: op het scherm "Twee passende speelrechten — jij kiest" (gemengd speelbeeld) kon de tekst in een kaart over de knop heen lopen wanneer het WordPress-thema van de site een hoogte-/overflowregel op `article`-elementen zet. De kaart en zijn inhoud zijn nu met voorrang beschermd tegen zulke regels van buitenaf, net als eerder al gebeurde voor themakleuren.

= 2.0.2 =
* De "Meer speelruimte"-kaart naast een handicapregistratie-/LoyalTee-advies toont niet langer de prijszin "Voor € X meer heb je een speelrecht dat al je opgegeven rondes dekt", alleen nog de twee bullets eronder (extra credits, onbeperkt flightgenoten introduceren).

= 2.0.1 =
* De golfswing-iconen bij "Grote baan" en "Kleine baan" (toegevoegd in 2.0.0) zijn weer verwijderd; die kaarten tonen nu alleen de titel en toelichting.
* "Bezoek pluginwebsite" in het WordPress-pluginoverzicht verwijst nu naar hollandschegolfclub.nl in plaats van de GitHub-repository.

= 2.0.0 =
* Iconen bij "Grote baan" en "Kleine baan" in stap 1 zijn vervangen: beide tonen nu dezelfde golfswing-pictogram (was een "9" resp. een vlaggetje) in het groen van de club, in plaats van twee verschillende stijlen.
* Het "Voorbehoud bij uitslag" (het "Let op bij [baan]: ..." bericht op het resultaatscherm) is per baan instelbaar gemaakt in het adminscherm (Instellingen → HGC Interne WebsiteTechniek), in plaats van vast in de code.
* De alternatiefkaart "Meer speelruimte" (het grotere speelrecht als upsell) is anders ingevuld: in plaats van "Je krijgt X credits extra voor € Y meer" staat er nu of dit grotere speelrecht al je opgegeven rondes volledig dekt of een groter deel daarvan, zonder een bedrag te herhalen dat al bovenaan de kaart staat.
* Auteur bijgewerkt naar Jesse Weevers | Hollandsche Golfclub.

= 1.32.0 =
* Openingstekst keuzehulp aangescherpt: "Twee stappen, ongeveer een minuut, zodat je weet wat je kosten zijn."
* Creditwaarden gecorrigeerd op basis van feedback: grote baan Rotterdam naar 0,9 credit, kleine baan Naarderbos met Shortgolf-speelrecht naar 0,75 credit, ShortGolf Utrecht naar 0,50 (HGC-speelrecht) / 0,75 (Shortgolf-speelrecht) credit per ronde.
* Maastricht International kwam ten onrechte voor als optie bij de kleine baan (er is daar geen shortgolf-speelrecht); nu alleen nog te kiezen als grote baan.
* Reymerswael en Maastricht International hebben een baanindeling met lussen die afwijkt van de standaard 9-holesindeling. De keuzehulp toont daar nu een voorbehoud bij in het resultaat; bij Reymerswael specifiek genoemd: naast de 12-holeslus (1,2 credit per ronde, de aanname in de berekening) bestaat er ook een 6-holeslus van 0,6 credit per ronde.
* Resultaatscherm herzien: "Wat je nu betaalt" / "Wat je per ronde betaalt" heten nu "Wat je vooraf betaalt" / "Wat je verder betaalt" (ook als kopje boven de resterende kosten bij gedeeltelijke dekking), "Volledige greenfee" heet "Losse greenfee", en het label bij gedeeltelijke dekking begint nu met "Let op:".
* De knoppenrij onder het advies is vervangen door "Meer over Handicapregistratie", "Meer over speelrechten", "Alle greenfeeprijzen" en "Naar de webshop", in die volgorde.
* Alle vinkjeslijsten met voordelen zijn verwijderd uit de adviesschermen: de keuzehulp verwijst voor de inhoud van een speelrecht bewust naar de website in plaats van dit zelf samen te vatten.
* De alternatiefkaart ("Meer vrijheid nodig?") heet nu "Meer speelruimte" en toont geen apart kadertje met knop meer, alleen de toelichting.
* Bugfix: het verschilbedrag in "Meer speelruimte" ("Voor € X meer...") rekende altijd met handicapregistratie inbegrepen, ook wanneer de schakelaar op "zonder handicapregistratie" stond. Daardoor klopte dat bedrag niet met de rest van het scherm. Volgt nu dezelfde schakelaar als de andere bedragen.
* Jeugd kreeg tot nu toe bij een laag aantal rondes altijd een regulier Jeugd-speelrecht geadviseerd, omdat handicapregistratie en LoyalTee alleen voor volwassenen beschikbaar waren. Jeugd heeft nu ook een handicapregistratie-route, met het vaste jeugdgreenfeetarief van EUR 10 per ronde (op elk park gelijk); LoyalTee blijft uitsluitend voor volwassenen.
* Onbenutte code opgeruimd die alleen nog de verwijderde vinkjeslijsten bediende.

= 1.31.0 =
* Boekingsschermen restaurantreservering volledig herbouwd, op basis van meegeleverde ontwerpen (2a: desktopwizard, 2b: mobiele popup):
  - Desktop: ingebouwde 3-stappen wizard (wanneer/hoeveel → tijd → gegevens) met dagenrij, +/- teller voor aantal personen, tijden gegroepeerd onder Lunch/Diner, een meelopende samenvatting in de zijbalk en een voortgangsbalk.
  - Mobiel (kleiner dan 760px): eerst een compacte teaserkaart met een "Reserveer uw tafel"-knop; die opent dezelfde boekingsstappen in een sheet die van onderop opschuift, met een vaste knop onderaan.
  - Nieuwe instellingen (optioneel): clublogo, parklogo, telefoonnummer, adres en een vrije tekst voor openingstijden — allemaal weg te laten, dan worden de bijbehorende regels gewoon niet getoond.
  - Bugfix onderweg: de mobiele sheet werd buiten de widget in de pagina gehangen, waardoor hij de kleuren en de box-sizing van de widget niet overerfde en zichtbaar kapot oogde (verkeerde kleuren, scheve afstanden). De sheet hangt nu binnen de widget zelf; `position: fixed` dekt nog steeds gewoon de hele viewport.
  - Bewuste keuzes: geen "X vrij"-aantal per dag in de dagenrij (zou 6 extra Connect-aanroepen per paginabezoek kosten, tegen de recente koude-start-aanpak in) en geen verzonnen annuleringstermijn in de tekst (die regel stond alleen in het ontwerp, niet in de echte Connect-koppeling).

= 1.30.0 =
* Bugfix restaurantreservering: de laadkaart bleef zichtbaar staan boven het echte formulier, ook nadat JavaScript hem al had verstopt. Oorzaak: een eigen CSS-regel voor die kaart (`display: flex`) won het altijd van het browserstandaard-gedrag voor het "verborgen"-attribuut, ongeacht wat JavaScript deed. Daardoor stond er permanent een dubbel, kapoog-ogend blok. Opgelost met een expliciete CSS-regel die voorrang krijgt zodra het element verborgen is.
* Restaurantreservering toont het boekingsformulier nu meteen bij het laden van de pagina, met redelijke standaardwaarden (datum vanaf vandaag, 1 t/m 12 personen), in plaats van te wachten tot de Connect-koppeling heeft geantwoord. Zodra de koppeling wel antwoord geeft, worden de echte restaurantnaam en de werkelijke grenzen voor datum en groepsgrootte alsnog toegepast, zonder de pagina te blokkeren. Bezoekers hoeven dus niet meer op een koude start te wachten voordat ze kunnen beginnen met invullen.

= 1.29.0 =
* Restaurantreservering: automatische warmhoud-ping toegevoegd. De onderliggende Connect-functie is serverless en valt na een tijdje stil ("koude start"); daardoor kon de eerste bezoeker na een stille periode enkele tellen op de widget moeten wachten. De plugin stuurt nu zelf elke 5 minuten een klein, gratis leesalleen-verzoek naar de Connect-koppeling om de functie warm te houden, zonder dat daarvoor iets ingesteld hoeft te worden. Werkt alleen als de site regelmatig bezoekers heeft (WP-Cron draait mee met paginabezoeken); voor een garantie ongeacht bezoekersaantal kan de Connect-beheerder ook een "minimum aantal instanties"-instelling overwegen aan de kant van Base44 zelf.

= 1.28.0 =
* Bugfix restaurantreservering: de laadtekst verdween meteen bij het openen van de pagina, terwijl de daadwerkelijke inhoud pas verscheen zodra de Connect-koppeling had geantwoord. Bij een trage koppeling (bijvoorbeeld een koude start) oogde de widget daardoor een paar tellen leeg en kapot. De laadstatus blijft nu zichtbaar totdat er echt iets te tonen is.
* Restaurantreservering visueel verder afgewerkt: draaiende laadindicator in plaats van kale tekst, een kopband met kleurverloop boven het formulier (zelfde patroon als de keuzehulp), en een zachte inkomanimatie voor kaarten, tijdsloten en het bevestigingsscherm.

= 1.27.0 =
* Nieuw hulpmiddel toegevoegd: Extra hulpmiddelen → Pluginmap opschonen. Voor als Plugins → Verwijderen een pluginmap als verwijderd meldt, maar hij na verversen terugkomt (WordPress’ eigen bestandssysteem-laag heeft dan geen echte schrijfrechten en negeert dat stilletjes). Dit verwijdert rechtstreeks met PHP, uitsluitend mappen direct onder wp-content/plugins; niets daarbuiten is te zien of te benaderen. Komt mee via deze plugin, dus geen aparte installatie nodig.

= 1.26.0 =
* De restaurantreservering in de HGC-huisstijl gezet: Poppins-lettertype (werd nog geladen als dat nog niet gebeurd was), de groentinten van de keuzehulp in plaats van de generieke standaardkleur, en afgeronde pil-chips voor de tijdstippen in plaats van vierkante knopjes. Functioneel ongewijzigd.

= 1.25.0 =
* Restaurantreservering (voorheen de losse plugin HGC Restaurant Reserveren) samengevoegd in deze plugin: één plugin, één versienummer, één auto-updater vanuit deze GitHub-repo, en de instellingen staan op dezelfde pagina (Instellingen → HGC Interne WebsiteTechniek). Shortcode [hgc_restaurant_reserveren park="almkreek"] of het blok “HGC Restaurant Reserveren”. De reserveringsdata zelf blijft buiten WordPress, bij HGC Connect; deze plugin doet alleen het formulier en een dunne AJAX-proxy naar de Connect-koppeling.
* Was eerder de losse plugin HGC Restaurant Reserveren v1.0.0; die kan na deze update gedeactiveerd en verwijderd worden.

= 1.24.0 =
* De prijs-per-ronde-kaarten voor grote en kleine baan verdwenen tot nu toe zodra een deel van de rondes op greenfee werd bijgespeeld, omdat de oude berekening de pakketprijs over alle gespeelde rondes verdeelde (inclusief de rondes die niet door credits gedekt zijn) en daardoor een te laag bedrag liet zien. Nu wordt de prijs per ronde berekend op basis van de credits: pakketprijs gedeeld door de credits die je koopt, keer het credittarief van die baan. Dat bedrag klopt ook als een deel van de rondes op greenfee gaat, dus de kaarten staan er weer, met een preciezer bedrag dan voorheen (bijvoorbeeld kleine baan: was eerder al zichtbaar maar te laag doordat dezelfde verdunning meespeelde).

= 1.23.1 =
* Het logo in de kopregel zakte weg van de rechterbovenhoek zodra de introzin de linkerkolom hoger maakte dan de logo-kolom, omdat de kopregel onderaan uitlijnde. Lijnt nu bovenaan uit.
* De alternatiefkaart ("Meer vrijheid nodig?" / "Meer speelruimte") stond op smallere paginabreedtes gestapeld met een doos-in-een-doos: een apart omkaderd vak binnen de toch al omkaderde kaart. De vaste 264px-kolom gold voorheen altijd, ongeacht de breedte; nu is een kolom naast elkaar pas de standaard vanaf voldoende brede pagina, en ziet de gestapelde versie er zonder dubbele rand ook verzorgd uit.

= 1.23.0 =
* Bugfix: had je meer credits nodig dan het grootste beschikbare pakket (bijv. boven de 200 bij een regulier speelrecht, boven het enige daluren-pakket, of boven het grootste Shortgolf-pakket), dan werd dat grootste pakket geadviseerd zonder de kosten van de resterende rondes mee te wegen, terwijl er al een eerlijk geprijsd alternatief bestond (dat pakket plus greenfee voor het tekort). Het te goedkope advies won daardoor onterecht. Raakte vooral daluren-spelers boven 20 credits per jaar.
* Bugfix: bij een baan zonder bekend greenfeetarief voor de kleine baan (Maastricht, Naarderbos) werd dat ontbrekende tarief intern als EUR 0 gelezen in plaats van als onbekend, waardoor handicapregistratie/LoyalTee daar tóch werden aangeboden met de kleine-baanrondes gratis gerekend. Die routes worden nu terecht uitgesloten zolang het tarief ontbreekt.
* De WordPress-configuratiesamenvoeging vult nu ook nieuwe LoyalTee-velden, nieuwe linkjes en een baan die na het laatst opslaan is toegevoegd automatisch aan; eerder verdween een nieuwe baan op een bestaande installatie totdat een beheerder handmatig opnieuw opsloeg.
* Kleine robuustheidsfix: het rekenmodel gaf een crash bij 0 rondes in plaats van nette lege uitkomst (het formulier voorkwam dit al, maar de onderliggende functie niet).
* Gevonden door vier onafhankelijke controles op de aanbevelingslogica; volledige audit (318.780 + 32.670 + 5.280 + 1.215 + 1.316.040 gevallen) draait schoon.

= 1.22.0 =
* Nieuwe vormgeving voor stap 1 (mockup 7b): een korte introzin onder de titel, de creditwaarde per baan nu als losse chips direct onder de baankiezer in plaats van een zin (bij de kleine baan apart voor HGC- en Shortgolf-speelrecht), en een toelichtende zin naast de knop onderaan. De bestaande sliders, invulvelden en baankiezer waren al dicht bij de mockup en zijn verder ongewijzigd.

= 1.21.0 =
* Nieuwe vormgeving doorgevoerd in de resterende adviesschermen: de keuze tussen twee speelrechten bij gemengd spelen (6c) krijgt nu gelijke, even hoge kolommen met een samenvatting eronder, en het scherm bij twee dicht bij elkaar liggende speelrechten volgt dezelfde kopregel en kaartstijl als de rest.
* Ongebruikte code opgeruimd die alleen nog de oude, vervangen kopregel bediende.

= 1.20.0 =
* Nieuwe vormgeving van het adviesscherm (eerste onderdeel): een smalle kopregel met de opgave en de registratieschakelaar in plaats van de grote groene hero, een label dat in een oogopslag zegt waar het advies om draait, genummerde stapkaarten bij handicapregistratie/LoyalTee, en een zachte alternatiefkaart met zwevend label in plaats van de losse voordelenblokken. Lettertype is Poppins geworden.
* De keuze tussen twee speelrechten bij gemengd spelen en de resterende schermen volgen in een latere versie.

= 1.19.1 =
* Bij LoyalTee stond er ook met de schakelaar Handicapregistratie meerekenen uit nog dat de rondes na de vrije rondes van je handicapregistratie per ronde worden afgerekend. De 2 vrije rondes komen echter uit die handicapregistratie; reken je die niet mee, dan geldt de vrijstelling ook niet. Zonder de schakelaar staan nu gewoon alle rondes, zonder vrijstelling te noemen.

= 1.19.0 =
* Winnen handicapregistratie of LoyalTee op prijs, dan blijft dat het advies. Ernaast staat nu altijd een kaart met het goedkoopste speelrecht dat alle opgegeven rondes wel dekt, met wat je daarvoor extra betaalt en wat je ervoor terugkrijgt: ruimte om vaker te spelen dan opgegeven en flightgenoten introduceren tegen het gereduceerde greenfeetarief.

= 1.18.4 =
* Opgelost: de kaart met de prijs per ronde op de kleine baan stond er ook wanneer rondes per stuk tegen greenfee worden afgerekend. Bij 15 rondes op de kleine baan van Almkreek stond er EUR 3,97 per ronde, terwijl dat EUR 16,10 is. Die kaart verschijnt nu alleen wanneer het bedrag volledig is.
* De kaart bovenaan heet Wat je vooraf betaalt zodra er rondes buiten dat bedrag vallen, in plaats van Verwachte kosten per jaar. Dat laatste beweerde een jaartotaal dat het niet was.

= 1.18.3 =
* Opgelost: op een site waar een beheerder ooit op Opslaan had gedrukt, waren handicapregistratie en LoyalTee onzichtbaar. De opgeslagen configuratie kreeg de nieuwe onderdelen niet mee, waardoor de keuzehulp terugviel op een speelrecht. Bij 3 rondes stond er dus EUR 485,00 in plaats van EUR 59,50.
* Ontbrekende onderdelen worden nu uit de standaard aangevuld: LoyalTee, de vrije rondes bij handicapregistratie en de greenfeetarieven per baan.
* Onder Instellingen zijn per baan alle vier de greenfeetarieven in te vullen: grote en kleine baan, normaal en gereduceerd. Opslaan wist ze niet meer.

= 1.18.2 =
* Bijspelen op greenfee wordt afgerond op hele rondes. Er stond bijvoorbeeld "De 17,8 rondes die je nog op de grote baan speelt", en zo’n ronde bestaat niet.
* Daarmee is het bedrag ook exact, want een greenfee betaal je per hele ronde. De keuzehulp rekende die laatste ronde eerder gedeeltelijk mee en kwam dus iets te laag uit.

= 1.18.1 =
* Het advies noemt het speelrecht en de vervolgaankoop, maar telt de aankopen niet meer op tot een bedrag voor het hele jaar. De kaart bovenaan heet bij zo’n route Prijs van dit speelrecht en noemt het bedrag per aankoop.
* De prijs per ronde blijft ongewijzigd; die is bij een herhaalroute gelijk of je hem over een aankoop of over het hele jaar rekent.

= 1.18.0 =
* Hetzelfde speelrecht nog eens kopen zodra de credits op zijn, kan nu het advies zijn. Bij 40 rondes op een baan van een credit per ronde adviseert de keuzehulp 20 credits voor EUR 485,00 met de melding dat je er een tweede bij koopt; samen EUR 970,00, tegen EUR 1.030,00 voor 60 credits.
* Het getoonde bedrag blijft de prijs van een aankoop. De kaart Verwachte kosten per jaar toont het jaartotaal, dus bij zo'n route EUR 970,00, en de prijs per ronde volgt datzelfde jaartotaal.

= 1.17.0 =
* Liggen twee routes van hetzelfde speelrecht dicht bij elkaar, dan staan die adviezen nu onder elkaar in plaats van naast elkaar. Over de volle breedte past de toelichting op twee regels in plaats van zes.
* De keuze tussen een HGC-speelrecht en een Shortgolf-speelrecht blijft naast elkaar staan; daar vergelijkt de bezoeker twee baantypen en dan helpt het om ze naast elkaar te zien.

= 1.16.1 =
* De keuzehulp gebruikt de volle breedte die de pagina hem geeft. De vaste maat van 1060 pixels is eruit, zodat twee kaarten naast elkaar meer ruimte krijgen en minder tekst hoeft af te breken.
* Een advieskaart kan zijn inhoud niet meer afkappen, ook niet wanneer het thema hoogtes of overflow oplegt.
* De knop staat onderaan de kaart. Staan er twee kaarten met verschillende inhoud naast elkaar, dan komt de lege ruimte boven de knop terecht in plaats van tussen de kop en de voordelenlijst.

= 1.16.0 =
* De keuzehulp houdt de ladder van de flyer aan: handicapregistratie, dan LoyalTee, dan een speelrecht. Vanaf 20 rondes per jaar is een speelrecht het advies, ook wanneer per ronde afrekenen daar nog een paar tientjes goedkoper uitvalt.
* Dat was nodig omdat de keuzehulp puur op prijs sorteerde. Bij 25 rondes op de grote en 25 op de kleine baan adviseerde zij LoyalTee voor EUR 945,50 tegen EUR 1.011,17 voor een speelrecht, een verschil van zeven procent, terwijl de flyer daar een speelrecht bij zet.
* De grens staat als feeRouteMaxRounds onder Instellingen en is standaard 20 rondes.

= 1.15.0 =
* Een kleiner Shortgolf-speelrecht met de resterende kleine-baanrondes op greenfee doet nu mee als kandidaat. Die route bestond alleen voor de grote baan, waardoor de keuzehulp bij 40 rondes op de kleine baan van Almkreek LoyalTee adviseerde voor EUR 539,10 terwijl Shortgolf met 20 credits op EUR 538,50 uitkomt.
* De bijspeelroute rekent het tekort nu af op de baan waar de rondes liggen: een Shortgolf-speelrecht op de kleine baan, de overige speelrechten op de grote.

= 1.14.0 =
* De greenfeetarieven van de kleine banen staan er nu in, overgenomen uit de flyer Hollandsche Golfclub Greenfees 2026. Per baan is zowel het normale als het gereduceerde tarief vastgelegd, voor de grote en de kleine baan.
* Daardoor gelden de routes handicapregistratie en LoyalTee nu ook voor wie op de kleine baan speelt, en voor wie beide baantypen combineert. Eerder konden die routes alleen worden aangeboden aan spelers die uitsluitend de grote baan lopen.
* De twee vrije rondes van de handicapregistratie gaan naar de duurste rondes, dus eerst de grote baan.
* Bij een gemengd speelbeeld verschijnt de keuze tussen twee speelrechten alleen nog wanneer een speelrecht ook werkelijk het goedkoopst is. Was een route die per ronde afrekent goedkoper, dan toonde de keuzehulp twee speelrechtkaarten terwijl het beste advies elders lag.
* Op de kaart voor handicapregistratie staat geen schakelaar meer om de registratie mee te rekenen: het getoonde bedrag is die registratie zelf.

= 1.13.0 =
* De keuzehulp kent nu de hele ladder van de flyer "Maak hier je keuze". Naast de speelrechten kan zij ook handicapregistratie adviseren voor wie heel af en toe golft, en LoyalTee voor wie af en toe golft.
* Bij handicapregistratie horen twee vrije rondes van 9 holes per kalenderjaar. Die tellen mee in de vergelijking.
* LoyalTee is terug in de configuratie: EUR 54, twintig procent korting op de greenfee, EUR 25 ballentegoed, ShortGolf Utrecht uitgesloten.
* Op een baan van een credit per ronde adviseert de keuzehulp nu handicapregistratie tot negen rondes, LoyalTee van tien tot zeventien, en daarboven een speelrecht. Eerder stond daar altijd een speelrecht van EUR 485, ook bij een enkele ronde.
* Deze twee routes rekenen per ronde af en verschijnen daarom alleen wanneer alle rondes op de grote baan vallen; voor de kleine baan is geen greenfeetarief vastgesteld.

= 1.12.0 =
* Liggen twee routes dicht bij elkaar, dan legt de keuzehulp de keuze bij de bezoeker met twee kaarten naast elkaar, net als bij een gemengd speelbeeld. Bij 35 rondes op een baan van 1 credit staat links 20 credits voor EUR 485,00 met de rondes daarna per ronde afgerekend, en rechts 60 credits voor EUR 1.030,00 met 25 credits ruimte over.
* De marge waarbinnen twee routes gelijkwaardig zijn, staat onder Instellingen en is standaard 15 procent. Daarbuiten adviseert de keuzehulp gewoon de goedkoopste route.
* Bij zo'n dubbele kaart staat er geen derde kaart met een alternatief meer onder.
* Het advies bij bijspelen op greenfee noemt nu ook de andere mogelijkheid: een nieuw speelrecht van hetzelfde aantal credits.

= 1.11.0 =
* Een kleiner speelrecht met de resterende rondes tegen het gereduceerde greenfeetarief doet nu mee als volwaardige optie. Wie 30 credits nodig heeft, krijgt daardoor 20 credits voor EUR 485,00 geadviseerd in plaats van 60 credits voor EUR 1.030,00. Het omslagpunt ligt rond 40 credits; daarboven dekt het grotere speelrecht alles en is dat weer het advies.
* Bij zo'n advies verschijnt geen prijs per ronde voor de grote baan, want die zou alleen de credits bevatten en dus te laag uitkomen.
* Teksten aangepast op verzoek van de club: HGC-keuzehulp, Het best passende speelrecht, Hoe ziet je golfjaar eruit, en rondes per 12 maanden in plaats van per jaar.
* De term algemeen speelrecht is HGC-speelrecht geworden.
* De baantypen heten nu Par 3/4/5-baan en Shortgolfbaan / Par 3-baan.

= 1.10.6 =
* Een onafgerond templatebestand dat nog in ontwikkeling is, zat per ongeluk in het pakket van 1.10.5. Het werd door geen enkele shortcode gebruikt en kon dus niets stukmaken, maar hoort niet in een release.

= 1.10.5 =
* Het gemarkeerde blok onderaan de advieskaart verschijnt alleen nog wanneer een speelrecht de opgegeven rondes niet dekt. Dekt het wel, dan zei dat blok hetzelfde als de regel erboven.
* Koppen breken niet meer af op een los woord.
* Het label "Hoeveel rondes per jaar?" is "Rondes per jaar" geworden, zodat het op een regel past.
* De kleine baan heet nu overal kleine baan; het woord Shortgolf is voorbehouden aan het speelrecht.

= 1.10.4 =
* De knop "Opnieuw controleren" op de updatepagina werkt nu ook voor deze plugin. De laatst gevonden release werd zes uur bewaard, waardoor WordPress na een nieuwe release nog uren meldde dat alles up-to-date was.
* Is GitHub onbereikbaar, dan wordt dat een kwartier onthouden. Zonder dat deed iedere updatecontrole opnieuw een verzoek met tien seconden wachttijd.

= 1.10.3 =
* De bedragen in de kostenkaarten boven het advies stonden klein en grijs in plaats van groot en donker. De opmaakregel voor de toelichting onder het bedrag pakte ook de tekst van het bedrag zelf mee, omdat dat in een span binnen de strong staat. Die regel geldt nu alleen voor de toelichting.
* Daarmee verdwijnt de lege ruimte boven het bedrag die de kaarten onnodig hoog maakte.

= 1.10.2 =
* De keuzehulp schildert in WordPress geen eigen achtergrond meer. Het lichtgroene kader met 32 pixels ruimte om de kaart was bedoeld als paginakleur voor de losse testpagina, maar verscheen in WordPress als een groen blok bovenop de achtergrond van het thema. In een pagina staat nu alleen de witte kaart; de testpagina houdt het kader.

= 1.10.1 =
* Opgelost: op de live site waren productnamen onleesbaar. Het WordPress-thema gaf koppen een witte kleur, en de keuzehulp liet die kleur over aan het thema. Kleur, regelafstand en afbreekstreepjes staan nu vast in de keuzehulp zelf, zodat de weergave in elk thema gelijk is.
* Daarmee verdwijnen ook de te ruime witruimte in de kostenkaarten en afbreekstreepjes midden in een woord.

= 1.10.0 =
* De plugin heet nu Hollandsche Golfclub Keuzehulp en staat in de map hgc-keuzehulp. De opgeslagen instellingen en alle shortcodes blijven ongewijzigd, dus bestaande pagina’s werken door. Een achtergebleven map hgc-credit-calculator op de server kan daarna weg.
* Het advies bestaat altijd uit één speelrecht. Dekt geen enkel speelrecht de opgegeven rondes, dan adviseert de keuzehulp het grootste speelrecht met de melding hoeveel het dekt, in plaats van een samengesteld advies als "120 credits + 2 x 20 credits" met een prijs voor drie aankopen.
* Bij jeugd- en dalurenspeelrechten bestaat alleen een pakket van 20 credits. Wie daar meer credits nodig heeft, ziet dus dat ene speelrecht met de melding dat het een deel van de rondes dekt.
* De instelling "Eén speelrecht heeft voorrang" is vervallen; dat is nu altijd zo.

= 1.9.0 =
* Golfpark Maastricht International en Golfpark Naarderbos hebben vastgestelde creditwaarden: Maastricht 1 credit voor de grote baan en 0,8 voor de kleine, Naarderbos 0,9 en 0,5. De markering "voorlopige waarden" is bij beide banen weg.
* Beide banen hebben nu ook een kleine baan in de keuzehulp.
* De gereduceerde greenfee van de grote baan staat erbij: Maastricht EUR 40,00 en Naarderbos EUR 24,00, het volledige tarief min 20 procent.
* Voor Maastricht en Naarderbos is nog geen Shortgolf-creditwaarde bekend, dus daar adviseert de keuzehulp geen Shortgolf-speelrecht.
* De route met meerdere aankopen staat niet meer als tweede advies. Zijn twee kleinere speelrechten samen goedkoper, dan staat nu het kleinere speelrecht eronder met de melding dat het de opgegeven rondes niet dekt en dat er een nieuw speelrecht bij kan zodra de credits op zijn.

= 1.8.1 =
* Handicapregistratie zit standaard niet meer in de getoonde bedragen. Een speelrecht van 60 credits staat er voor EUR 1.030,00 en een Shortgolf-speelrecht van 60 credits voor EUR 585,00.
* De bezoeker kan handicapregistratie in het advies zelf aanvinken; de bedragen lopen dan op naar EUR 1.089,50 en EUR 644,50.
* Een beheerder kan de standaardstand omzetten onder Instellingen.

= 1.8.0 =
* De gereduceerde greenfees wegen mee bij het bepalen van het advies, maar blijven buiten het getoonde bedrag. Dat bedrag is de prijs van het speelrecht zelf.
* Het advies vermeldt dat de rondes op de grote baan per ronde worden afgerekend tegen het gereduceerde greenfeetarief en dat dat bedrag niet in de prijs zit.

= 1.7.1 =
* De gereduceerde greenfeetarieven van de grote baan zijn ingevuld voor veertien golfparken, overgenomen uit de flyer Hollandsche Golfclub Greenfees 2026.
* Voor Golfpark Naarderbos staat geen tarief op die flyer; ShortGolf Utrecht heeft geen grote baan. Die twee velden blijven leeg.

= 1.7.0 =
* Per baan is het gereduceerde greenfeetarief voor een ronde van 9 holes op de grote baan in te vullen onder Instellingen.
* De keuzehulp rekent de grote-baanrondes van een Shortgolf-speelrecht tegen dat tarief mee, zodat de vergelijking met een algemeen speelrecht eerlijk is. Bij 60 kleine en 8 grote rondes komt Shortgolf daarmee als advies naar voren.
* Het greenfeetarief zelf wordt niet aan de bezoeker getoond. Het zit verwerkt in het totaalbedrag; er verschijnt geen tarief per ronde en geen kostenkaart voor de grote baan.
* Zolang een tarief leeg is, verandert er niets: het advies meldt dan dat de grote-baanrondes buiten het speelrecht vallen.

= 1.6.1 =
* Een algemeen speelrecht vermeldt dat je onbeperkt medespelers kunt introduceren tegen een gereduceerd greenfeetarief.
* Een Shortgolf-speelrecht vermeldt dat je op de grote banen tegen een gereduceerd greenfeetarief speelt.

= 1.6.0 =
* Het geadviseerde speelrecht dekt altijd alle opgegeven rondes. Zijn er 31,2 credits nodig, dan adviseert de keuzehulp 60 credits in plaats van een instappakket van 20 credits.
* Zijn meerdere kleinere pakketten samen goedkoper, dan staat het kleinere speelrecht als tweede advies onder het hoofdadvies, met de melding dat het de rondes niet dekt.
* Bestaat er geen speelrecht dat de rondes in één keer dekt, dan noemt het advies de benodigde combinatie expliciet, bijvoorbeeld 2 x 20 credits bij een jeugdspeelrecht.
* Het advies toont geen instapprijs meer die het opgegeven golfjaar niet dekt.

= 1.5.0 =
* De verhouding tussen kleine- en grote-baanrondes bepaalt het advies. Overheerst de kleine baan, dan adviseert de keuzehulp een Shortgolf-speelrecht omdat die credits daar voordeliger zijn.
* Bij een gemengd speelbeeld legt de keuzehulp de keuze bij de bezoeker: een groene kaart voor het algemene speelrecht en een oranje kaart voor Shortgolf.
* Het advies toont een schakelaar voor handicapregistratie. Alle bedragen wisselen direct mee, ook die van de aanbeveling en van de alternatieve optie.
* Aanbeveling en alternatief tonen nu allebei het bedrag zelf in plaats van alleen een omschrijving.
* Een beheerder stelt de drempelwaarden voor het speelbeeld in onder Instellingen.
* Bij een startpakket vermeldt het advies waar de bezoeker uitkomt als hij al zijn rondes speelt, met het aantal benodigde credits, het aantal speelrechten en het totaalbedrag.

= 1.4.2 =
* De lichte Clubhuis-vormgeving is de definitieve standaard; de shortcode opent direct de keuzehulp zonder ontwerpselectie.
* De keuzehulp rekent uitsluitend met credits, speelrechtprijzen en handicapregistratie.
* Tarieven en producten voor losse rondes zijn volledig uit de plugin verwijderd.
* Als meerdere kleine pakketten nodig zouden zijn, adviseert de keuzehulp eerst één passend startpakket en pas later verlengen.
* De effectieve kosten per grote en kleine ronde sluiten nu aan op het getoonde totaalbedrag.
* Een automatische rekenaudit controleert alle producttypen, banen, leeftijden, daluren en grenswaarden.

= 1.4.1 =
* De vijf ontwerpkaarten openen nu direct de keuzehulp “Welk speelrecht past bij mij?”.
* Het gekozen ontwerp loopt door in alle formuliervelden, knoppen en resultaten van de keuzehulp.

= 1.4.0 =
* Nieuwe ontwerpkeuze aan het begin met vijf visuele stijlen: Clubhuis, Fairway, Scorekaart, Tour en Energie.
* Het gekozen ontwerp wordt toegepast op de routekeuze, calculator en resultaten zonder de berekeningen te wijzigen.
* Bezoekers kunnen eenvoudig teruggaan om een ander ontwerp te bekijken.
* De ontwerpkeuze is responsive en meetbaar via afzonderlijke analyticsgebeurtenissen.

= 1.3.0 =
* Nieuwe, volledig responsive start voor persoonlijk speelrechtadvies.
* Officieel Hollandsche Golfclub-logo en een duidelijkere, websitewaardige merkpresentatie in alle stappen.
* Golfjaar-invoer vernieuwd tot één rustig paneel; sliders ondersteunen nu maximaal 400 rondes van 9 holes per jaar.
* Bij een hoog speelvolume adviseert de keuzehulp eerst het speelrecht van 200 credits; de bezoeker kan verlengen zodra die credits werkelijk op zijn.
* Alternatieve creditpakketten sluiten aan op het geadviseerde speelvolume.
* Bij 60 credits toont de uitkomst 120 credits voor meer speelruimte; bij 120 credits toont zij 60 credits als voordeligere instapoptie.
* Nieuwe analyticsgebeurtenissen voor het bekijken van de keuzehulp.

= 1.2.0 =
* Nieuwe shortcodes voor de speelrechtkeuzehulp.

= 1.1.0 =
* Omgebouwd van kostenvergelijker naar speelrechtkeuzehulp.
* Aparte invoer en baanselectie voor grote en kleine 9-holesrondes.
* Afzonderlijke creditwaarden voor algemene en Shortgolf-speelrechten.
* Shortgolf wordt bij gemengd spelen alleen geadviseerd bij voldoende kleine-baanrondes.
* Opeenvolgende creditpakketten worden geadviseerd wanneer één pakket niet volstaat.
* Toont de effectieve kosten per grote- en kleine-baanronde.
* Handicapregistratie blijft standaard inbegrepen en verlaagt het benodigde aantal credits niet.

= 1.0.2 =
* Alle zichtbare merkvermeldingen uitgeschreven naar Hollandsche Golfclub.
* Invoer vereenvoudigd naar 9-holesrondes op een grote of kleine baan.
* Handicapregistratie wordt standaard in ieder advies meegenomen.
* Aanbeveling, call-to-action en inbegrepen voordelen duidelijker vormgegeven.

= 1.0.1 =
* Plugin geschikt gemaakt voor Git-deploy vanuit wordpress/wp-content/plugins.
* Speelrechten met credits kunnen met handicapregistratie van Hollandsche Golfclub worden gecombineerd.

= 1.0.0 =
* Eerste WordPress-pluginversie.
