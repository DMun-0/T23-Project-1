# Review Summary: IT2810-H25-T23

*Generated on 2025-10-14*

---

## REST API

**Feilhåndtering, loading-states og validering av API-respons**

Det er behov for tydeligere validering og robust håndtering av API-respons i hentefunksjonene og i komponentene som bruker dataene, spesielt for å håndtere manglende eller uventede verdier (null/NaN) og strukturendringer i responsen. Dette oppstår i parse/transform-steget etter kall mot SSB og i UI-komponentenes visning av data, og kan føre til at brukergrensesnittet oppfører seg rart eller knekker ved uventet input. Anbefalt tiltak er å validere responsens struktur før parsing, gi trygge fallback-verdier for manglende data og forbedre loading- og error-states slik at brukeren får klar tilbakemelding ved feil. Dette vil øke robustheten og gjøre applikasjonen mindre sårbar for endringer i APIet.

Reviewer(s): [Alice10](#rest-api-alice10), [Jordan24](#rest-api-jordan24), [Piper](#rest-api-piper)

**For få ressurser hentet (mindre enn krav)**

Flere anmeldere påpeker at API-responsen per i dag gir færre ressurser enn kravspesifikasjonen (fire istedenfor minst fem), noe som gjør at kravet ikke er oppfylt og begrenser funksjonaliteten i appen. Dette gjelder selve datainnhentingen fra SSB/PxWeb og reduserer datasettes dekning og mulighet for søk og filtrering i applikasjonen. For å rette opp bør dere kontrollere hvilke variabler og filtre som sendes til API-et, utvide spørringen til å inkludere de manglende ressursene, eller tilby et alternativt endepunkt/oppdaterte parametere som gir minst fem ressurser. Dokumentasjon eller feilmelding om datamengde kan også gjøre grensetilfeller tydeligere for brukeren.

Reviewer(s): [Emery](#rest-api-emery), [Piper](#rest-api-piper)

**Hent mer presist fra serveren og gjør parametere konfigurerbare**

Det pekes på at dere i praksis henter hele datasett og gjør mye av filtreringen i klienten i stedet for å be serveren returnere bare det som trengs; i SSB/PxWeb vil dette ofte løses ved å sende POST-forespørsler med filtre (regioner, år, variabel). I tillegg er år og boligtype i dag delvis hardkodet og det er begrenset mulighet for søk eller å hente flere steder. Konsekvensen er større payloads, tregere applikasjon og mindre fleksibilitet for brukeren, samt at koden blir mer skjør hvis dere antar fast rekkefølge i data. Forslagene er å implementere server-side filtrering (POST med filtre), gjøre år/boligtype og utvalg konfigurerbare i UI, og slå opp feltnavn fremfor å stole på rekkefølge for å gjøre koden mer robust.

Reviewer(s): [Jordan24](#rest-api-jordan24), [Piper](#rest-api-piper)

**Justering av caching og gjenhentingsatferd i TanStack Query**

Selv om TanStack Query er riktig brukt, anbefales det å finjustere query-innstillingene for bedre ytelse og færre unødvendige kall. Det foreslås å sette lengre staleTime, slå av automatisk refetch on focus der det ikke er ønskelig, og støtte avbrudd (abort) av pågående forespørsler hvis brukeren navigerer bort, slik at appen ikke henter data på nytt uten grunn og ikke venter på utdaterte kall. I tillegg bør loading-states forbedres slik at brukeropplevelsen ved venting eller feil blir tydeligere. Disse endringene vil redusere nettverksbruk, gjøre UI mer responsivt og forhindre race-tilstander ved navigasjon.

Reviewer(s): [Jordan24](#rest-api-jordan24), [Alice10](#rest-api-alice10)

**Kommentarer og dokumentasjon bør forklare hvorfor og beskrive kompleks logikk**

Kommentaren i koden bør gå fra å beskrive hva koden gjør til også å forklare hvorfor en løsning er valgt og å dokumentere kompleks forretningslogikk, spesielt ved plassene der det gjøres indekseringer og kompliserte beregninger. Dette gjelder blant annet index-beregningen i transform-steget, hvor dagens kommentarer ikke forklarer formelens opphav eller antagelser. Bedre forklaring i kommentarer og eventuelt ekstra dokumentasjon vil gjøre det enklere for andre utviklere å vedlikeholde og videreutvikle koden uten å feiltolke logikken. En enkel løsning er å legge til rationale-kommentarer og korte eksempler som viser forventet input og output for de kompliserte beregningene.

Reviewer(s): [Piper](#rest-api-piper)

---

## HTML, CSS, Typescript

**Duplisering og ustrukturert CSS-filer**

Det er gjentakende overlapp og duplisering mellom stilfilene, særlig mellom annaApp.css og App.css, hvor annaApp.css tilsynelatende ikke brukes og inneholder samme regler som App.css. Dette gjør det vanskelig å forstå hvilke stiler som er gjeldende og øker vedlikeholdsbyrden, spesielt når filnavn ikke er nøytrale. Flere foreslår å slette overflødige filer, slå sammen eller konsolidere regler, og i stedet ha enten én felles stilfil eller tydelige per-komponent CSS-filer med nøytrale navn for bedre oversikt. Å rydde opp i filstrukturen vil gjøre koden enklere å vedlikeholde og redusere forvirring for nye bidragsytere.

Reviewer(s): [Val23](#html--css--typescript-val23), [Alex](#html--css--typescript-alex), [Jordan24](#html--css--typescript-jordan24), [Piper](#html--css--typescript-piper), [Alice10](#html--css--typescript-alice10)


**Semantikk, metadata og ARIA-attributter**

Index.html og enkelte øvingsfiler har mangler i head-delen (manglende meta charset, feil lang-attributt og unødvendige elementer som <h1> i head eller footer utenfor body), og React-komponentene bør levere semantiske landemerker (<header>, <main>, <footer>) i stedet for å stole på statiske filer. Dette svekker tilgjengeligheten og kan føre til dårligere opplevelse for skjermlesere og søkemotorer. Forslagene inkluderer å sette korrekt lang="nb", legge til <meta charset="utf-8">, fjerne eller rydde opp i gamle øvingsfiler, og legge til riktige ARIA-attributter som aria-pressed på favorittknappen og aria-expanded/aria-controls på menyknappen. Å rette disse vil forbedre tilgjengeligheten og gjøre siden mer korrekt strukturert.

Reviewer(s): [Jordan24](#html--css--typescript-jordan24), [Emery](#html--css--typescript-emery)


**Typebruk og organisering av TypeScript-typer**

Det brukes generelle typer som any for API-data flere steder, og typene for data fra API-et blandes med interne felter som isFavorite, noe som gjør det uklart hvilke data som kommer fra serveren versus hva som er lokal state. Dette reduserer type-sikkerheten og kan føre til runtime-feil eller misforståelser i koden. Anbefalte tiltak er å definere separate typer for API-responsen og for komponentenes interne modeller, samle alle typer i types.ts hvis filen skal brukes, og fjerne unødvendige kommentarer og returverdier som ikke tas i bruk. Å stramme opp typene vil gjøre koden klarere og tryggere å videreutvikle.

Reviewer(s): [Val23](#html--css--typescript-val23), [Jordan24](#html--css--typescript-jordan24), [Piper](#html--css--typescript-piper)


**Responsivitet, fargevariabler og fokus/tilgjengelighet**

CSS kan forbedres ved å innføre farge- og breakpoint-variabler, samle media queries og bruke teknikker som clamp() for bedre skalering av tekst og størrelser mellom min og maks. I tillegg er det bekymring rundt bruk av outline: none uten gode :focus-visible-stiler, samt at knapper og interaktive elementer bør være store nok (minst 44x44px) og ha konsistente fokus-, hover- og disabled-stiler for å oppfylle WCAG-krav. Manglende eller ufullstendige media queries og inkonsekvente responsive bilder kan føre til dårlig opplevelse på mobil og nedsatt tilgjengelighet. Implementer CSS-variabler, samle og gjenbruk breakpoints, sørg for tydelig fokusindikasjon og standardiser størrelser for touch-mål for bedre tilgjengelighet og brukervennlighet.

Reviewer(s): [Jordan24](#html--css--typescript-jordan24), [Piper](#html--css--typescript-piper), [Beau2](#html--css--typescript-beau2)


**Inline-styling i .tsx-filer**

Det brukes enkelte inline-stiler direkte i .tsx-filer (for eksempel i BoligPrisHeatmap.tsx og på HTML-elementer), noe som bryter med ønsket om å holde presentasjon i CSS og gjør komponentene mindre konsistente. Dette gjør det vanskeligere å vedlikeholde visuelle endringer og bryter prinsippet om én kilde for stil. Anbefalingen er å flytte disse stilene inn i tilhørende CSS-filer per komponent, og sikre at hver komponent har sin egen stilfil som importeres av .tsx-filen. Å samle stilene i CSS gir bedre oversikt og gjør det enklere å gjenbruke og justere visuell oppførsel.

Reviewer(s): [Alex](#html--css--typescript-alex), [Piper](#html--css--typescript-piper)

---

## Dokumentasjon

**Manglende teknisk dokumentasjon og setup-instruksjoner**

README og repo mangler dypere teknisk dokumentasjon, spesielt API-detaljer, komponentbeskrivelser, oppsett- og installasjonsinstruksjoner, samt tydelig forklaring av testoppsettet og hvordan tester kjøres. Dette gjør det vanskelig for en ekstern utvikler eller sensor å forstå hvordan integrasjoner fungerer, hvilke data som lagres og hvordan man starter og feilsøker applikasjonen. Flere reviewere påpeker også at informasjon om hva som ligger i LocalStorage og hvordan den brukes bør beskrives for å avklare tilstandshåndtering. Forbedringer vil være å legge inn en teknisk seksjon i README eller egne dokumenter som inneholder API-dokumentasjon, konkrete installasjons- og kjørekommandoer, komponentoversikt og en instruksjon for testkjøring og testinnhold.

Reviewer(s): [Piper](#dokumentasjon-piper), [Alice10](#dokumentasjon-alice10), [Beau2](#dokumentasjon-beau2), [Jordan24](#dokumentasjon-jordan24)

  
**Uklar struktur og for mye prosessorientert innhold i repo**

Dokumentasjonen oppleves delvis som prosessorientert og spredt, med møtereferater og progresjonsmapper som tar plass i stedet for en konsis teknisk README; dette gjør det mindre oversiktlig for en ekstern leser. Flere mener at alt relevant innhold bør samles i én README med klare seksjoner som prosjektbeskrivelse, funksjonalitet, installasjon/kjøring, testing og arkitektur, og at mindre relevante filer (for eksempel detaljer om snacks-ansvar) kan fjernes fra repo. Manglende oppdeling av "Startup"-delen, testing og arkitektur gjør det også vanskelig å få raskt grep om prosjektets struktur og produkt. En god løsning er å konsolidere informasjonen, fjerne eller arkivere prosess-dokumentasjon som ikke trengs i selve repoet, og lage tydelige overskrifter og separate seksjoner for teknisk innhold.

Reviewer(s): [Jordan24](#dokumentasjon-jordan24), [Beau2](#dokumentasjon-beau2)

  
**Manglende refleksjon rundt Git-prosessen**

Det nevnes at dokumentasjonen mangler en refleksjon over hvordan Git har blitt brukt i prosjektet, for eksempel valg av branching-strategi, commit-praksis og generell arbeidsflyt. Fraværet av denne informasjonen gjør det vanskelig å vurdere hvordan teamet har koordinert utvikling og håndtert versjonskontrollutfordringer. Å inkludere en kort seksjon om Git-prosessen ville gi bedre innsikt i samarbeidsmodellen og kunne dokumentere læring og forbedringer knyttet til arbeidsflyten. Anbefalingen er å legge til en beskrivelse av Git-strategi, eksempler på gode commit-meldinger og eventuelle retningslinjer gruppen fulgte.

Reviewer(s): [Val23](#dokumentasjon-val23)

  
**Manglende lenke til virtuell maskin (VM)**

Det savnes en direkte lenke i README til gruppens virtuelle maskin eller annen demo-instans som gjør det enkelt å starte eller inspisere miljøet. Uten denne peker det motredusert tilgang for veiledere eller testere som ønsker å kjøre eller evaluere applikasjonen i samme miljø som dere brukte. Å legge inn en tydelig lenke til VM-en og kort instruksjon for tilgang vil gjøre evalueringen enklere og mer repeterbar. En enkel forbedring er å legge til URL og eventuelle påloggingsdetaljer eller referanser til en instruksjonseksjon i README.

Reviewer(s): [Jordan24](#dokumentasjon-jordan24)

---

## Læringsutbytte

**Usikkerhet rundt læringsutbytte ved bruk av AI**

Det påpekes at det finnes mange kommentarer og tegn på at deler av koden er generert med AI, noe som gjør det uklart hvor mye dere faktisk har lært selv i dette første prosjektet. Dette finner sted gjennom store deler av kodebasen og kommentarfeltene, og kan føre til at teamet ikke får solid forståelse av løsninger og beslutninger bak koden. Konsekvensen kan bli svakere evne til vedlikehold og videreutvikling fordi man ikke kjenner detaljene godt nok. Anbefalingen er å sette seg inn i den genererte koden, gjenskape eller refaktorere viktige deler selv, og kunne forklare arkitekturvalg og implementeringer for å sikre reelt læringsutbytte.

Reviewer(s): [Piper](#l-ringsutbytte-piper)

**Arkitekturprinsipper og gjenbrukbare komponenter**

Anmeldelsen peker på at dere bør lære og anvende arkitekturens "best principles" og bryte grensesnittet opp i gjenbrukbare komponenter for bedre struktur. Dette gjelder prosjektets overordnede oppbygning og komponentstruktur, og mangel på slike prinsipper kan føre til duplisering, vanskeligheter med testing og tregere utvikling fremover. Forbedring vil gjøre koden mer vedlikeholdbar og enklere å utvide. Forslagene er å studere komponentbasert design, identifisere felles funksjonalitet, og refaktorere UI og logikk inn i små, gjenbrukbare enheter.

Reviewer(s): [Piper](#l-ringsutbytte-piper)

**Separasjon av CSS fra komponentene**

Det blir anbefalt å separere CSS fra komponentene i prosjektet i stedet for å blande stil og logikk tett sammen. Problemet opptrer der stilregler ligger direkte i eller tett knyttet til komponentfilene, noe som kan gjøre vedlikehold og gjenbruk vanskeligere og føre til stilduplisering. Bedre separasjon vil gjøre det enklere å endre utseende sentralt og redusere utilsiktede sideeffekter mellom komponenter. Tiltaket er å trekke ut stilene til egne fil(er) eller bruke modulære/styrte stilmetoder som gjør grensesnittene mer forutsigbare og gjenbrukbare.

Reviewer(s): [Piper](#l-ringsutbytte-piper)

**Bedre utnyttelse av API-et**

Anmeldelsen anbefaler å utnytte API-et mer effektivt i stedet for å løse for mye på klienten eller ha ustrukturert dataflyt. Dette problemet gjelder hvordan data hentes og behandles i applikasjonen, og dårlig API-bruk kan føre til unødvendig kompleks klientlogikk og mindre skalerbar arkitektur. Ved å flytte mer ansvar til backend og bruke API-endepunkter riktig blir applikasjonen både enklere og mer robust. Forslaget er å kartlegge hvilke operasjoner som bør håndteres av API-et, implementere konsistente kall og bruke serveren til validering og forretningslogikk der det gir mening.

Reviewer(s): [Piper](#l-ringsutbytte-piper)

---

## Responsivt design

**Bilder skalerer ikke riktig på mobil**

Bildene for hver by skalerer ikke korrekt i mobilvisning og bryter ofte ut av kortene slik at de dekker innhold eller skaper horisontal scrolling. Dette skjer hovedsakelig i mobil- og nettbrettvisning og fører til dårlig brukbarhet og visuelt rot, selv om desktopversjonen fungerer godt. Flere foreslår å gjøre bildene dynamiske ved å fjerne faste størrelser og bruke object-fit, max-width: 100% eller tilpassede media queries slik at bilder tilpasser seg kort og skjermbredde. Å implementere responsive bildekonteinere og justere mellomrom via media queries vil trolig løse overflow-problemet og gi en mer robust mobilopplevelse.

Reviewer(s): [Val23](#responsivt-design-val23), [Alex](#responsivt-design-alex), [Alice10](#responsivt-design-alice10), [Piper](#responsivt-design-piper), [Beau2](#responsivt-design-beau2)


**Ujevn knapp- og pilstørrelse og plassering**

En anmelder påpeker at knappene i navigasjonen er ujevne — knappen "forrige" er større enn "neste" — og at pilene er plassert ulikt i boksene, noe som gir et inkonsekvent og rotete inntrykk. Dette forekommer i selve navigasjons- eller kortkomponentene og kan svekke brukeropplevelsen ved å gjøre kontrollene mindre forutsigbare. Forbedring kan gjøres ved å standardisere knappestørrelser, padding og ikonstørrelser, samt bruke konsistent alignment i CSS (for eksempel ved hjelp av flexbox eller grid-alignment). Enkle justeringer av stilregler vil gi et ryddigere og mer profesjonelt grensesnitt.

Reviewer(s): [Alex](#responsivt-design-alex)


**Tom eller delvis utfylt plass på store skjermer**

På svært brede skjermer fylles noen sider bare delvis, slik at innholdet bare bruker halve skjermbredden og bunnen fremstår som tom eller ubalansert. Dette observeres i desktop/utvidet skjermvisning og gir et ufullstendig visuelt inntrykk selv om komponentene i seg selv ser korrekte ut. Løsningen er å vurdere maksimumsbredde på containere, sentrering av innhold, eller å bruke responsive layouter som justerer antall kolonner eller strekkes for å utnytte tilgjengelig plass bedre. Å definere et konsistent container-max-width eller dynamisk grid-oppsett vil gjøre siden mer estetisk på store skjermer.

Reviewer(s): [Alex](#responsivt-design-alex)


**Begrenset mulighet til å vurdere mobilvisning (testmiljø)**

En av vurdererne kunne ikke bekrefte mobiltilpasningen fordi den virtuelle maskinen ikke var satt opp, og vedkommende måtte kjøre prosjektet lokalt på sin egen PC for å vurdere desktopversjonen, noe som gjør vurderingen av mobilresponsivitet usikker. Dette gjelder test- og vurderingssituasjonen og betyr at noen funksjonskrav kan være blitt vurdert uten komplett mobiltest. For å gjøre evalueringen enklere for eksterne vurderere anbefales det å tilby en fungerende demo eller en enkel måte å starte applikasjonen i et nettlesbart miljø, i tillegg til å inkludere skjermbilder eller dokumentasjon av mobilvisninger. Det vil forbedre tilliten til at mobiltilpasningen faktisk er testet og fungerer som forventet.

Reviewer(s): [Jordan24](#responsivt-design-jordan24)

---

## Utforming og stiling

**Knapp- og favorittindikatorstil**

Flere anmeldere påpeker at knappene og indikatoren for favoritt kunne vært tydeligere og bedre utformet; spesielt ble det nevnt at favorittmarkeringen i dag gjør hele bakgrunnen gul, noe som oppleves forstyrrende, og at favorittknappen samtidig ligger litt gjemt. Dette forekommer i appens hovedgrensesnitt der man markerer byer og navigerer mellom kort, og påvirker både brukbarhet og oppfattelsen av visuelt fokus. Forbedringer som å fylle stjerneikonet i stedet for å endre hele bakgrunnsfargen, gjøre knappene mer distinkte og gjøre favorittknappen mer synlig vil øke klarheten og redusere visuell støy. Slike endringer vil gjøre interaksjonene mer intuitive uten å endre appens overordnede enkle stil.

Reviewer(s): [Val23](#utforming-og-stiling-val23), [Jordan24](#utforming-og-stiling-jordan24), [Piper](#utforming-og-stiling-piper)

    
**Mellomrom, visuell hierarki og responsivitet**

Flere reviewere peker på at appen kunne hatt bedre luft mellom elementene, tydeligere visuell separasjon mellom seksjoner og justering av enkelte knappers størrelse for bedre proporsjoner, i tillegg til manglende eller uferdig media query-implementasjon. Dette gjelder hovedsakelig layouten på kortene og navigasjonsknappene, og påvirker lesbarhet, skanning av innhold og brukeropplevelse på ulike skjermstørrelser. Bedre spacing, sterkere hierarki og fullføring av responsive regler vil gjøre innholdet enklere å oppfatte og forbedre brukeropplevelsen på mobil og nettbrett. Å justere padding/margin, gjøre knappene mer proporsjonale og fullføre media queries vil rette opp disse problemene raskt.

Reviewer(s): [Alice10](#utforming-og-stiling-alice10), [Jordan24](#utforming-og-stiling-jordan24), [Piper](#utforming-og-stiling-piper)

    
**CSS-organisering og vedlikeholdbarhet**

Noen anmeldere peker på overlappende eller uklare stilfiler — for eksempel to CSS-filer med overlappende regler og bruk av inline CSS — som kan skape konflikter og gjøre koden vanskelig å vedlikeholde. Dette gjelder prosjektets stilark (App.css og annaApp.css) og måten stiler er spredd eller skrevet inn i komponentene, og det fører til økt risiko for bugs og vanskeligere videreutvikling. Anbefalt tiltak er å konsolidere og organisere stilene, unngå inline CSS, gi hver komponent sin egen CSS-modul eller fil og unngå personnavn i filnavn for å holde repoet ryddig. Bedre struktur og klar separasjon av ansvar vil gjøre både vedlikehold og videreutvikling enklere.

Reviewer(s): [Piper](#utforming-og-stiling-piper), [Beau2](#utforming-og-stiling-beau2)

    
**Fargetema og visuell interesse**

Flere mener at designet er veldig rent og funksjonelt, men samtidig noe kjedelig og kunne hatt et mer spennende fargetema eller tydeligere fargebruk for å løfte uttrykket uten å miste enkelheten. Dette gjelder appens generelle fargesammensetning og knappestil, og påvirker hvordan brukerne opplever appens personlighet og engasjement. Et tydeligere fargekonsept, gjerne støttet av bruk av CSS-variabler eller :root for å håndtere fargepaletten, vil gjøre det enklere å eksperimentere med og vedlikeholde farger. Å introdusere en konsistent fargepalett og bruke variabler vil både gi mer visuelt liv og forenkle framtidige designendringer.

Reviewer(s): [Val23](#utforming-og-stiling-val23), [Beau2](#utforming-og-stiling-beau2)

---

## Web storage API

**Manglende og utydelig bruk av sessionStorage vs. localStorage**

Filtrering og midlertidige UI-tilstander er enten ikke lagret på konsistent måte eller ikke lagret med sessionStorage slik oppgaven antyder, noe som gjør at filtreringsvalg ikke alltid oppfører seg forventet ved refresh eller nye faner. Flere anmeldere påpeker at filtrering (for eksempel makspris og andre filtervalg) enten nullstilles eller oppfører seg ulikt mellom økter, og at det ikke er tydelig hvilke data som bør være kortvarige kontra permanente. Dette svekker brukeropplevelsen og gjør det vanskelig å vise at både localStorage og sessionStorage er mestret som krav. Forslagene som er nevnt inkluderer å bruke sessionStorage for kortlivede, fane-spesifikke valg (f.eks. prisfilter, meny-tilstand) og eventuelt flytte valg som bør være persistente til localStorage, samt eksplisitt implementere og demonstrere begge mekanismene i koden.

Reviewer(s): [Val23](#web-storage-api-val23), [Jordan24](#web-storage-api-jordan24), [Alex](#web-storage-api-alex), [Alice10](#web-storage-api-alice10), [Beau2](#web-storage-api-beau2)

---

**Uensartet lagringsmønster og behov for en felles abstraksjon**

Prosjektet bruker flere forskjellige måter å håndtere storage på, og det finnes indikasjoner på både flere tilnærminger og at enkelte filer som storage.ts ikke blir brukt, noe som skaper forvirring. Dette gjør vedlikehold vanskeligere og øker sannsynligheten for feil når teamet skal oppdatere eller endre lagringslogikk. Anbefalingen er å standardisere ved å lage en enkelt, generisk storage-utility som sentraliserer les/skriv/slett-operasjoner, helst med typede grensesnitt i stedet for any for bedre type-sikkerhet. En slik abstraksjon vil også gjøre det enklere å bytte mellom localStorage og sessionStorage der det er nødvendig og å sikre konsistens i hele koden.

Reviewer(s): [Piper](#web-storage-api-piper), [Alex](#web-storage-api-alex), [Emery](#web-storage-api-emery)

---

**Manglende mulighet for å nullstille lagret data**

Det finnes ingen tydelig funksjonalitet i applikasjonen for å tømme eller tilbakestille lagret data fra localStorage/sessionStorage, noe som gjør at brukere og testere må rydde dette manuelt i nettleseren. Dette ble spesielt påpekt som et forbedringspotensial for å gjøre det enklere å teste ulike tilstander og gi brukeren kontroll over sine lagrede valg. Å legge til en knapp eller innstilling for å slette eller tilbakestille lagrede favoritter og filtervalg ville forbedre brukervennlighet og feilsøking. Implementasjonen kan være en enkel "tilbakestill lagring"-kontroll som kaller den sentraliserte storage-utilityen for å rydde relevante nøkler.

Reviewer(s): [Val23](#web-storage-api-val23)

---

**Feilhåndtering ved localStorage bør styrkes**

Selv om det finnes eksempler på try-catch rundt favorittlagring og noen gode elementer for feilhåndtering, etterlyses mer robust håndtering av feil ved localStorage-operasjoner og bedre fallbacks. Uten god feilhåndtering kan applikasjonen oppføre seg uforutsigbart i miljøer hvor storage er deaktivert eller når kvoter overskrides, noe som kan føre til tap av data eller dårlig brukerfeedback. Forslagene inkluderer å utvide try-catch, gi tydelig tilbakemelding til brukeren ved feil, logge feil for enklere debugging og ha alternativer (f.eks. minne-basert fallback) når persistent storage ikke er tilgjengelig. Dette vil gjøre lagringsfunksjonaliteten mer robust og brukervennlig på tvers av ulike miljøer.

Reviewer(s): [Alice10](#web-storage-api-alice10), [Piper](#web-storage-api-piper)

---

## Bruk av git

**Problemer med åpne issues og manglende koblinger mellom issues, branches og pull requests**

Mange issues står fortsatt åpne og det er ofte ingen tydelig kobling mellom issues, branches og pull requests i repoet, noe som gjør det vanskelig å se hva som faktisk er ferdig og hva som pågår. Dette opptrer i hele arbeidsflyten i prosjektet — issues ser ut til å være beskrevet, men blir ikke lukket eller linket fra PR-er og branches, og PR-beskrivelsene mangler noen ganger detalj. Konsekvensen er redusert oversikt og vanskeligheter med å følge fremdrift og ansvarsfordeling. Anbefalte tiltak er å lukke issues når arbeid er ferdig, linke PR-er til relevante issues, åpne brancher fra det aktuelle issue og legge mer utfyllende beskrivelser i PR-ene; bruk av tydelige labels kan også hjelpe til med å kategorisere arbeidet bedre.

Reviewer(s): [Val23](#bruk-av-git-val23), [Emery](#bruk-av-git-emery), [Jordan24](#bruk-av-git-jordan24), [Piper](#bruk-av-git-piper), [Alice10](#bruk-av-git-alice10), [Beau2](#bruk-av-git-beau2)

---

**Utydelig branching-strategi og navn på brancher**

Gruppa bruker få eller gjenbrukte brancher og flere branches har utydelige navn (noen er til og med personnavn), noe som gjør det vanskelig å vite hva som faktisk blir jobbet med i hver branch. Dette går igjen i repoets branch-historikk og fører til at det er utfordrende å isolere arbeid, teste funksjoner eller koble endringer tilbake til issues. For bedre oversikt anbefales en tydelig branching-strategi der hver branch knyttes til ett issue, at branch-navn er beskrivende (gjerne med issue-nummer), og at man unngår å bruke personnavn i branch-navn. Å nummerere eller standardisere branch-navn i henhold til issue gir også enklere navigering og samarbeid.

Reviewer(s): [Val23](#bruk-av-git-val23), [Jordan24](#bruk-av-git-jordan24), [Alice10](#bruk-av-git-alice10), [Piper](#bruk-av-git-piper), [Beau2](#bruk-av-git-beau2)

---

**Uinformative eller upresise commit-meldinger og for lite granularitet i commits**

Flere commit-meldinger er korte, uformelle eller vag («dette fungerer», «ferdig motherfuckers»), og noen commits inneholder store sammenslåtte endringer som helst burde vært delt opp. Slike meldinger og for stor omfang i commits gjør det vanskeligere for andre å forstå hva som er endret, tilbakeføre endringer eller følge utviklingshistorikken. Forslagene er å bruke mer beskrivende commit-meldinger, vurdere «conventional commits» for standardisering og å gjøre hyppigere, mer granulære commits som hver dekker én logisk endring. Dette vil øke sporbarheten og gjøre gjennomgang og feilsøking enklere for hele teamet.

Reviewer(s): [Jordan24](#bruk-av-git-jordan24), [Alex](#bruk-av-git-alex), [Alice10](#bruk-av-git-alice10), [Piper](#bruk-av-git-piper), [Beau2](#bruk-av-git-beau2)

---

**Flere issues opprettet av samme person — uklar ansvarsfordeling**

Det ser ut til at de fleste eller alle issues er opprettet av samme person, noe som gjør det uklart hvem som eier eller jobber med de enkelte oppgavene. Når én person styrer issue-opprettelsen kan det svekke synligheten av enkeltmedlemmers bidrag og gjøre det vanskeligere å fordele arbeid jevnt. For å unngå dette ville det være nyttig at flere i teamet oppretter og tildeler issues, samt oppdaterer og lukker dem etter hvert som arbeid fullføres, slik at ansvar og fremdrift blir tydeligere. Dette fremmer også mer aktiv deltakelse og bedre sporing av hvem som gjør hva.

Reviewer(s): [Val23](#bruk-av-git-val23)

---

## Utforming og interaksjon

**Skjult filtreringsmeny og menynavigasjon**

Filtreringsfunksjonene ligger delvis skjult bak en hamburger-meny, noe som gjør dem mindre synlige og svekker oppdagbarheten i brukergrensesnittet. Flere anmeldere påpeker at dette er et problem spesielt på desktop hvor en mer fremtredende meny ville vært nyttig, og det er også foreslått at menyen bør lukkes når brukeren klikker utenfor for bedre interaksjon. Dette gjør det vanskeligere for brukere å finne og bruke filtrene raskt, og kan redusere effektiviteten ved utforskning av innholdet. Et forslag er å flytte filtre mer synlig i desktop-visning, sikre at menyen kan lukkes ved klikk utenfor, og vurdere å ha vedvarende kontroller slik at navigasjon og filtrering alltid er tilgjengelig. 

Reviewer(s): [Val23](#utforming-og-interaksjon-val23), [Alice10](#utforming-og-interaksjon-alice10), [Alex](#utforming-og-interaksjon-alex)


**Maksprisfilter fungerer dårlig og input er upraktisk**

Det er rapportert at makspris-filteret enten ikke returnerer resultater uansett verdi eller er tungvint å bruke fordi pilene krever svært mange klikk. Dette forekommer i filterområdet for "Maks pris per kvm" og gjør at brukere enten ikke får noen treff eller blir tvunget til å skrive inn verdien manuelt. Effekten er at filtreringen oppleves upålitelig og mindre intuitiv, noe som hemmer effektiv bruk av sortering og søk. Løsningen er å rette den underliggende feilen som gir tomme resultater, tillate direkte tekstinput med en tydelig eksempelplassholder (f.eks. "eks. 52 000") og fjerne eller forbedre piltastlogikken slik at den er praktisk for store tall. 

Reviewer(s): [Val23](#utforming-og-interaksjon-val23), [Jordan24](#utforming-og-interaksjon-jordan24)


**Manglende tomtilstand og manglende "tilbakestill filter"**

Det mangler en god tomtilstand når ingen resultater finnes etter filtrering, og det finnes ingen tydelig, lett tilgjengelig knapp for å tilbakestille alle filtre. Anmelderen peker også på at navigasjonsknapper og dropdown bør forbli synlige og på plass selv når et bilde vises, slik at brukergrensesnittet ikke føles urolig eller forvirrende. Uten en informativ tomtilstand og rask måte å fjerne filtre på kan brukerne bli stående fast eller bruke unødvendig tid på å manuelt slette input. Anbefalingene er å implementere en tydelig tomtilstand med veiledning, legge til en enkel "reset filter"-knapp og sikre at navigasjons- og filterkontroller forblir konsistente i layouten. 

Reviewer(s): [Beau2](#utforming-og-interaksjon-beau2)


**Utydelige sorteringsetiketter**

Sorteringsvalgene kan være uklare for brukere siden det ikke alltid fremgår om sorteringen gjelder pris eller annen dimensjon, og hvordan rekkefølgen vises. Dette ble spesielt nevnt i sammenheng med sortering etter pris, hvor det foreslås å bruke eksplisitte etiketter som "lavest pris først" eller "høyest pris først" slik at brukeren umiddelbart forstår hva valget gjør. Når sorteringsmekanismen ikke er tydelig, reduseres brukervennligheten og man risikerer feilaktige antakelser om hvordan innholdet ordenes. En enkel forbedring er å endre etiketter til klare beskrivelser og vise aktiv sortering visuelt. 

Reviewer(s): [Jordan24](#utforming-og-interaksjon-jordan24)


**Begrensede filtrerings- og sorteringsvalg**

Det etterlyses mer variasjon i hvilke filtrerings- og sorteringsvalg som tilbys, samt en egen desktop-meny for å oppfylle kravene fullt ut. Dette ble trukket frem som en forbedring for å gi brukerne flere måter å finne og sammenligne ressurser på, særlig i desktop-visninger hvor plass og forventninger er annerledes enn på mobil. Manglende variasjon kan gjøre applikasjonen mindre fleksibel for brukere med ulike behov og begrense funksjonalitetsdekningen. Forslagene er å utvide settet av filtre og sorteringsalternativer og å lage en desktop-spesifikk menylayout som gjør disse valgene lett tilgjengelige. 

Reviewer(s): [Alice10](#utforming-og-interaksjon-alice10)

---

## React

**Manglende tydelig separasjon mellom logikk og presentasjon**

Noen komponenter blander forretningslogikk og visningslogikk, spesielt mer omfattende komponenter som BoligPrisHeatmap, noe som gjør koden mer forvirrende og vanskeligere å vedlikeholde. Dette ble påpekt av Val23 og Piper, og Alice10 foreslår at logikk som håndterer filtrering, navigasjon og favoritter bør flyttes ut av presentasjonskomponentene. Når logikk ligger tett sammen med UI blir det tyngre å teste, gjenbruke og skalere komponentene, og det øker risikoen for uønskede sideeffekter. Forbedringen kan være å splitte store komponenter i mindre presentasjons- og kontroller-komponenter, og å flytte gjentagende logikk til egne hooks eller hjelpefunksjoner for å gjøre koden mer modulær og enklere å lese.

Reviewer(s): [Val23](#react-val23), [Alice10](#react-alice10), [Piper](#react-piper)


**Mangler gjenbrukbare custom hooks og helpers**

Flere anmeldere nevner at noen deler av logikken gjentas og at prosjektet vil ha nytte av flere custom hooks og samlende hjelpefunksjoner for state og lagring. Alice10 anbefaler å lage custom hooks for å redusere duplisering, og Jordan24 foreslår å samle all local/sessionStorage-bruk i én helper for konsistens. Uten slike gjenbrukbare abstraksjoner kan vedlikehold kreve endringer på flere steder samtidig og gjøre feilsøking mer tidkrevende. Løsningen er å ekstraktere felles logikk til custom hooks (for eksempel useFilter, useFavorites) og et sentralt storage-API som håndterer både localStorage og sessionStorage.

Reviewer(s): [Alice10](#react-alice10), [Jordan24](#react-jordan24)


**Caching av filtrering og sortering (useMemo)**

Det anbefales å bruke useMemo for å cache resultatene av filtrering og sortering slik at disse beregningene ikke kjøres unødvendig ofte, spesielt i komponenter som håndterer store datasett eller hyppige re-renders. Jordan24 nevner dette konkret som en måte å gjøre applikasjonen mer tilgjengelig og ytelseseffektiv ved å unngå unødvendig arbeid ved hver render. Uten caching kan appen oppleve unødvendig treghet og høyere CPU-bruk ved hver interaksjon. En praktisk endring er å omslutte dyrere transformasjoner av data med useMemo og å memoize callback-funksjoner der det er hensiktsmessig.

Reviewer(s): [Jordan24](#react-jordan24)


**Tekniske forbedringer og best practices**

Jordan24 peker på flere konkrete forbedringer som vil gjøre løsningen mer robust: bruk bare én QueryClientProvider plassert i main.tsx, lagre valgt region som en stabil kode i stedet for indeks for å unngå feil ved filtrering, samle local/sessionStorage-håndtering i en helper og vurdere sessionStorage for midlertidig filtrering, fjerne ubrukte returverdier og bruke "nb-NO" i toLocaleString for korrekt lokal formatering. Disse endringene retter seg mot hovedsakelig konfigurasjon og datahåndtering og vil redusere feil, gjøre datafiltrering mer pålitelig og gi konsistent formatering. Implementering av disse beste praksisene vil også gjøre koden mer profesjonell og enklere å videreføre i større applikasjoner.

Reviewer(s): [Jordan24](#react-jordan24)

---

## Generell vurdering av løsninger

**Git-historikk og repository-hygiene**

Git-historikken og repo-oppsettet gjør koden vanskelig å forstå og vedlikeholde, blant annet fordi node_modules ligger i hovedgrenen og commit-historikken er uoversiktlig. Dette forekommer i prosjektets hovedrepo og gjør det tungt for andre å gjennomgå endringer eller bruke prosjektet direkte fra main. Konsekvensen er at feil og forbedringer blir vanskeligere å spore, og at vedlikehold og samarbeid hemmes. Rettet tiltak vil være å fjerne node_modules fra repo (legge det i .gitignore), rydde opp i commit-historikken og bruke tydeligere commits og branches, samt redusere unødvendige eller forstyrrende kommentarblokker i koden. 

Reviewer(s): [Jordan24](#generell-vurdering-av-l-sninger-jordan24), [Piper](#generell-vurdering-av-l-sninger-piper)


**Begrenset funksjonalitet og hardkoding av data**

UI-en viser kun fire byer og bruker hardkodet innhold i stedet for å hente mer informasjon fra API-et, noe som begrenser funksjonaliteten og brukeropplevelsen. Dette skjer i visningen av byer og hvordan data bygges opp i applikasjonen, og gjør at søk og utforskning ikke fungerer som forventet. Effekten er et produkt som akkurat oppfyller kravene, men som gir liten innsikt i API-bruk og begrenser hva brukeren kan gjøre. Forbedringer som ble foreslått er å implementere søk, hente og vise mer informasjon per by via API-kall, vise flere byer dynamisk og unngå hardkoding for å demonstrere bedre funksjonalitet og kunnskap. 

Reviewer(s): [Piper](#generell-vurdering-av-l-sninger-piper)


**Manglende artefakter og responsivitetsvurdering**

Det mangler enkelte artefakter og funksjoner som gjør det vanskelig for vurderere å bedømme prosjektet fullstendig, som en virtuell maskin eller klare instruksjoner for å teste responsivt design, samt manglende session storage. Disse manglene ble påpekt i prosjektets leveranser og dokumentasjon, og betyr at deler av kravene enten ikke er implementert eller ikke kan vurderes av sensorer. Konsekvensen er at læringsutbytte og teknisk gjennomføring ikke blir fullt synlig, noe som kan senke vurderingen eller gi uklare tilbakemeldinger. Det som anbefales er å legge ved en VM eller tydelige testinstruksjoner, implementere session storage hvis det er krav eller forklares hvorfor det ikke er nødvendig, og sikre at responsivt design kan testes og dokumenteres. 

Reviewer(s): [Jordan24](#generell-vurdering-av-l-sninger-jordan24)

---

## Testing

**Manglende dekning av edge-cases, loading/error og integrasjonstester**

Testene mangler dekning for flere viktige scenarier som edge-cases, loading- og error-tilstander, og det finnes få eller ingen integrasjonstester som verifiserer at komponentene samarbeider i praksis. Dette blir nevnt spesielt i gjennomgangen av BoligPrisHeatmap og generelle testområder, og gjør at feil ved grenseverdier eller nettverksfeil kan passere uoppdaget. Uten slike tester risikerer prosjektet ustabile brukeropplevelser i feiltilfeller og lavere tillit til testene ved endringer. Anbefalingen er å utvide testdekningen med integrasjonstester, eksplisitte tester for loading og error, samt målrettede edge-case-scenarier og API-mocking slik at disse situasjonene verifiseres automatisk.

Reviewer(s): [Val23](#testing-val23), [Jordan24](#testing-jordan24), [Piper](#testing-piper)


**Manglende testkonfigurasjon og kjørbarhet**

Det er påpekt at testene ikke alltid kan kjøres lokalt fordi nødvendig testkonfigurasjon mangler eller er feil, og at prosjektet mangler et "test" script i package.json som gjør det enkelt å starte testene. Dette ble nevnt som årsak til at noen testers arbeid ikke kunne verifiseres og at snapshot-tester tilsynelatende feiler i deres miljøer, noe som hindrer både gjennomgang og kontinuerlig testing. Konsekvensen er at kvalitetssikring bremser opp og at bidragsytere og CI ikke får en tydelig måte å kjøre testene på. Løsningen er å legge inn et test-script i package.json, dokumentere nødvendig testkonfigurasjon og sikre at testoppsettet fungerer i både lokale og CI-miljøer.

Reviewer(s): [Alice10](#testing-alice10), [Piper](#testing-piper)


**Forbedre realisme i interaksjonstester og tilgjengelighetssjekker**

Flere foreslår å gjøre interaksjonstestene mer realistiske og robuste ved å bruke userEvent fremfor fireEvent, pakke komponenter som bruker React Query inn i en QueryClientProvider, mocke localStorage og legge inn eksplisitte tilgjengelighetssjekker (f.eks. aria-pressed for favorittknapp og aria-expanded/aria-controls for menyer). Dette gjelder tester som simulerer favoritter, navigasjon og filtrering, og påvirker hvor godt testene speiler faktisk brukeratferd og tilgjengelighetskrav. Bedre mocking og riktig test-scaffolding vil gjøre testene mer pålitelige og meningsfulle, og det anbefales også å supplere snapshot-testing med konkrete assertions på funksjonalitet som filtrering, sortering og navigasjon. Implementering av disse tiltakene vil heve testkvaliteten og gi bedre dekning av realistiske brukerflyter.

Reviewer(s): [Jordan24](#testing-jordan24), [Val23](#testing-val23)

---


# Original Feedback

## REST API

<a id="rest-api-val23"></a>
**Reviewer Val23:**

> Positivt:
> - API-kall blir samlet opp på riktig måte og gir en god struktur
> - Ingen tegn som tyder på unødvendig kall
> - TanStackQuerey blir brukt til henting av data og caching
> - God bruk av kommentarer
> 
> Oppsummert:
> - Riktig REST API integrasjon som virker effektiv.

<a id="rest-api-emery"></a>
**Reviewer Emery:**

> Bruken av REST API-et er ryddig og funksjonell. Fetch-funksjonen henter data fra SSB, håndterer HTTP-feil korrekt, og parser JSON-responsen til et format som er lett å bruke i applikasjonen. Indeksering og transformasjon av dataene er godt løst. Det eneste kravet som er ikke fullført er at applikasjonen håndterer færre data enn forventet, siden kravet spesifiserer minst fem ressurser, mens API-et foreløpig gir fire.

<a id="rest-api-jordan24"></a>
**Reviewer Jordan24:**

> Løsningen deres på REST API har en god start. Dere henter data “on the fly” og bruker React Query slik dere skal. 
> 
> Det viktigste å forbedre er å be serveren om bare det dere trenger i stedet for å laste hele datasettet og regne i klienten, slik dere etter min forståelse gjør nå.  I SSB/PxWeb betyr det å sende en POST med filtre \(regioner, år, variabel\). Da blir svaret mye mindre og appen raskere. Dere bør for øvrig ikke stole på fast rekkefølge i data, men heller slå opp på feltnavn så koden ikke ryker hvis SSB endrer strukturen. 
> I React Query bør dere sette lang cache-tid \(staleTime\) og skru av refetch on focus så dere ikke henter på nytt uten grunn, og støtt avbryt av forespørsel \(abort\) hvis brukeren navigerer bort. Håndter også at noen verdier kan mangle \(null/NaN\) så UI ikke oppfører seg rart dersom dette skulle oppstå. 

<a id="rest-api-alex"></a>
**Reviewer Alex:**

> Å ta i bruk en egen folder for api, var oversiktlig og lett for meg å finne fram til korrekt fil. Koden transformerer API-responsen til et format som er lett å bruke i React-komponenter. Den henter JSON-data fra SSB \(Statistiske sentralbyrå\), og utfører feilsjekk. fetchRegionData\(\) returnerer en array av RegionData-objekter. TanStack Query er godt brukt, blant annet i BoligPrisHeatmap.tsx. Bruk av REST API er godt løst!

<a id="rest-api-alice10"></a>
**Reviewer Alice10:**

> API-integrasjonen er godt implementert med TanStack Query for data fetching og caching. Bruken av useQuery hook viser god forståelse av asynkron datahåndtering. API-kallene ser ut til å være optimalisert uten unødvendige requests. Kunne hatt bedre feilhåndtering og loading states for å forbedre brukeropplevelsen ved API-feil.

<a id="rest-api-piper"></a>
**Reviewer Piper:**

> API-integrasjonen med SSB fungerer greit og håndterer flerdimensjonal data korrekt. TanStack Query er satt opp med useQuery og gir caching og loading states. HTTP-feilhåndtering er implementert.
> 
> År og boligtype kunne gjøres konfigurerbare med parametere i stedet for hardkoding, så brukeren kan velge andre år eller boligtyper. Akkurat nå hentes bare 4 steder, og det er ikke mulig å gjøre søk i databasen. Legg også til validering av API-respons struktur før parsing.
> 
> Kommentarene i koden bør også forbedres her - i stedet for å forklare hva koden gjør \("Parse response JSON"\), forklar hvorfor eller kompleks forretningslogikk. For eksempel er index-beregningen kompleks og kunne hatt bedre forklaring av formelen.

<a id="rest-api-beau2"></a>
**Reviewer Beau2:**

> Jeg ser dere har et eget API lag \(fetchRegionData\) som overfører dataene fra SSB til et enkelt regionData-array som gjør det oversiktlig og er en god løsning. Dere viser god bruk av TanStack query.
> 
> 

---

## HTML, CSS, Typescript

<a id="html--css--typescript-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Generelt god bruk av HTML, skrevet på en enkel og ren måte
> - CSS er godt implementert og koden er ryddig og lesbar
> - Typescript blir implementert og brukt i egne .tsx filer med tilhørende typer.
> 
> Forbedringspotensiale:
> - Noe overlapp i css filene annaApp.css og App.css? Litt vannskelig å forstå hensikten bak.
> - Noe bruk av generelle typer som "any" for API-data, burde spesifisere nærmere hva som returneres. 
> 
> Oppsummering:
> Kravene for bruk av HTML og CSS er møtt og typescript brukes som forventet. Noe uklar CSS-struktur og løs bruk av typer. 
> 
> 

<a id="html--css--typescript-emery"></a>
**Reviewer Emery:**

> Bruken av HTML, CSS og TypeScript er ryddig og oversiktlig. Komponentene er godt delt opp, med Header som håndterer sortering, filter og visning av favoritter på en tydelig måte, og App som legger alt inn i QueryClientProvider. CSS-en er organisert for hver komponent, noe som gjør stiler enkle å vedlikeholde. Dere kunne bare bruke mer semantiske HTML-elementer der <div> brukes mye.

<a id="html--css--typescript-jordan24"></a>
**Reviewer Jordan24:**

> HTML: index.html inne i Project-1 er grei for en React-app, men sett riktig språk \(lang="nb" i stedet for en\) ettersom siden er på norsk, og legg til <meta charset="utf-8">.  Gjerne også en kort beskrivelse. Med tanke på tilgjengelighet bør favorittknappen ha aria-pressed, og menyknappen bør aria-expanded og aria-controls. Selve strukturen \(<header>, <main>, <footer>\) bør komme fra React-komponentene. Filene i basicInfo/ ser ut som øving og bør enten fjernes eller ryddes. De mangler korrekt <head>, har flere <h1> feil, som <h1> inni <head>, footer utenfor <body>, og masse unødvendige inline-stiler. Det gjør koden lite tilgjengelig og uoversiktlig. 
> 
> CSS: CSS-en deres fungerer, men kan ryddes opp for bedre tilgjengelighet og brukervennlighet. Slå sammen til én stilfil \(ikke to app-filer\) og fjern doble regler. Bruk nøytrale filnavn \(personnavn er dårlig praksis\). Unngå outline: none uten å legge til en tydelig :focus-visible-stil slik at tastaturbrukere ser hvor fokus er. Bruk fargevariabler for jevnt tema og gode kontraster, gjør bilder konsekvent responsive, og definer mobilmenyen bare én gang med en is-open-klasse for enklere kode og riktig ARIA-støtte. Til slutt bør knapper, input og select ha felles stiler for fokus, hover og deaktivert. De bør og være store nok \(minst 44x44px\) for å være lett å bruke på mobil og oppfylle WCAG-krav.
> 
> TypeScript: TypeScript-koden deres fungerer bra og er ryddig, men noen ting kan gjøres enklere og bedre: For å gjøre koden tydeligere kan dere skille mellom data som kommer fra API-et og data dere legger til selv \(for eksempel isFavorite\) ved å lage to typer. Dere kan også samle all bruk av localStorage i en felles helper og fjerne returverdier dere ikke bruker. 
> 

<a id="html--css--typescript-alex"></a>
**Reviewer Alex:**

> TypeScriptkoden tar i bruk className for å lenke til ulike komponenter i CSS-filene, som gjør det enklere å lese korrekt kode. Litt styling brukt i selve tsx-filer, for eksempel i BoligPrisHeatmap.tsx, dette burde flyttes til dens css-fil. Ville ha vært mer oversiktlig å ha en egen css-fil til de ulike tsx-filene deres. Kunne ha slettet annaApp.css, siden App.css inneholder svært lik kode. I tillegg til at annaApp.css ikke brukes noen steder i koden. TypeScript-filene er oversiktlige og forståelige. Gruppen tar i bruk react-komponenter korrekt, som generer HTML dynamisk.

<a id="html--css--typescript-alice10"></a>
**Reviewer Alice10:**

> HTML-strukturen er godt organisert med semantiske elementer og tilgjengelighetsattributter som aria-label. CSS-en er ryddig med gode media queries for responsivt design, men kunne hatt bedre organisering av klasser og mindre duplisering. TypeScript-koden viser god type-sikkerhet med egendefinerte interfaces og proper typing av props og state, samt god bruk av React hooks og funksjonell programmering.

<a id="html--css--typescript-piper"></a>
**Reviewer Piper:**

> HTML: God bruk av semantiske elementer som <header>, <main>, <nav> og <footer>. Ser også at dere har brukt ARIA-labels på hamburger-knappen for bedre tilgjengelighet. 
> 
> CSS: Som nevnt - duplisering mellom CSS-filer bør fikses. Kan vurdere å bruke CSS-variabler for konsistente farger og spacing. Media queries er ikke helt fullstendig ferdig implementert, og dere kjører innline styling på html elementene. Hver komponent kan ha en egen css fil som hører til komponenten. Dette er AI dårlig på \(css\) - så her må dere nesten sette dere litt inn i det selv. 
> 
> TypeScript: dere har en types.ts, men dere lagrer kun en av typene deres i den. Om dere først skal ha denne filen, flytt over alle typer inn i denne. Bruk av kommentarer her er også i største laget. Om koden er godt skrevet så trengs det ikke kommentarer for å lese den. Vær litt mer obs på dette til neste gang, de blir med automatisk når gpt genererer kode, men de er bare i veien så fjern de. 

<a id="html--css--typescript-beau2"></a>
**Reviewer Beau2:**

> Dere har en god bruk av HTML-tagger: Dere bruker landemerker som header, nav, section og figure, og har alt-tekst på bilder. Det gjør siden enklere å forstå for brukere. Videre har dere i TS klare data for data \(RegionData\) og ryddige hjelpefiler \(utils\) gir god struktur og sørger for mindre feil.
> 
> Forbedring:
> Kommer igjen tilbake til CSS når det kommer til skalering. Samle breakpoints som variabler for gjenbruk og vurder å bruke clamp\(\) for forstørrelser slik at teksten skalerer bra mellom min- og max-verdi. 

---

## Dokumentasjon

<a id="dokumentasjon-val23"></a>
**Reviewer Val23:**

> Positivt:
> - README fil eksisterer i prosjektmappen og rot, den er utfyllende og gir brukeren en god forklaring på hvordan man skal kjøre applikasjonen.
> - Dokumentasjonen er godt strukturert og gir et relevant innblikk på valg av API, bruk av KI og andre verktøy.
> - God refleksjon rundt utfordringer
> 
> Forbedringspotensiale:
> - Mangler noe refleksjon rundt Git-prosessen
> 
> Oppsummert:
> God og gjennomgående dokumentasjon av prosessen, utfordringer og verktøy som brukes, kunne utdypet noe mer om hvordan Git er brukt gjennom prosjektet.
> 

<a id="dokumentasjon-emery"></a>
**Reviewer Emery:**

> Dokumentasjonen er oversiktlig, lesbar og gir en tydelig beskrivelse av prosjektets mål, funksjonalitet og arbeidsprosess. Den forklarer hva applikasjonen gjør, hvilke teknologier som er brukt, og hvordan gruppen har organisert arbeidet, inkludert fordeling av oppgaver og problemløsning underveis. Det er bra at dere nevner læring, testing, linting og bruk av KI-verktøy, da dette gir kontekst til utviklingsprosessen.

<a id="dokumentasjon-jordan24"></a>
**Reviewer Jordan24:**

> Dokumentasjonen er generelt lesbar og forståelig, og gir et godt innblikk i både prosess og samarbeid i gruppa. Likevel kunne den vært bedre strukturert og mer oversiktlig dersom alt var samlet i én README-fil i et mer klassisk format, med tydelige seksjoner for prosjektbeskrivelse, funksjonalitet og testing, samt hvordan gjøre installasjon/kjøring. Det ville gjort det enklere for en ekstern leser å finne frem til relevant informasjon. Slik den står nå er mye av innholdet mer prosessorientert \(f.eks. møtereferater, oppgavefordeling og snacks-ansvar\), noe som oppleves mindre relevant å ha med i selve prosjektet. Det er positivt at gruppa har dokumentert arbeidsformen, men dette er ikke relevant å ha med i repo. Hele mappen med Progresjon og dokumentasjon kan etter min mening fjernes. For innleveringen ville det vært mer nyttig å prioritere teknisk dokumentasjon og en klar brukerveiledning. Jeg savner også en link til gruppas virtuelle maskin i README-en. 

<a id="dokumentasjon-alex"></a>
**Reviewer Alex:**

> Veldig god dokumentasjon. Gir innsikt i hvordan oppgaver har blitt fordelt innad i gruppen. Gir innsikt i gruppens progresjon, hva de har lært og hvordan de har løst utfordringer. Dette reflekteres tydelig i deres nettside. Informasjon om ulike teknologier og tjenester brukt for å lage nettleseren er listet opp. Dokumentasjonen er lesbar, oversiktlig, relevant og forstårlig. 

<a id="dokumentasjon-alice10"></a>
**Reviewer Alice10:**

> README-en er godt strukturert med tydelig beskrivelse av prosjektet og gruppens arbeidsfordeling. Dokumentasjonen forklarer valg og løsninger godt, og det er positivt at de dokumenterer bruk av KI. Progresjonsdokumentasjonen gir god innsikt i utviklingsprosessen. Dokumentasjonen kunne hatt bedre teknisk detaljering av API-integrasjon og test-setup, samt mer spesifikke instruksjoner for installasjon og kjøring.

<a id="dokumentasjon-piper"></a>
**Reviewer Piper:**

> README mangler teknisk dybde. Ingen API-dokumentasjon, ingen setup-instruksjoner, ingen komponent-dokumentasjon. Dere er derimot flinke til å dokumentere valg, og hvordan dere har jobbet og hva dere har jobbet med. Merk her at commit meldinger allerede viser hva dere har jobbet med, så kanskje ikke like viktig å skrive i README hvem som har gjort hva. 
> 

<a id="dokumentasjon-beau2"></a>
**Reviewer Beau2:**

> Dere har skrevet ryddig og god dokumentasjon som beskriver hva det er nettsiden skal gjøre og er grei å forstå. Det er godt beskrevet hvem som hadde ansvaret for hva som er bra for å få et innsyn i prosessen. Fint at dere nevner de ulike verktøyene dere har brukt under prosessen som TanStack query osv.
> 
> Forbedring:
> Savner at dere skriver om hva som blir testet i testene deres, og hvordan de kjøres.
> Det er verdt å nevne hva det er som blir lagret i LocalStorage og hvordan det da blir brukt i mappestrukturen.
> 
> Alt i alt så er det en grei dokumentasjon, men jeg savner at dere har en mer tydelig oppdeling av "Startup"-del, egen seksjon for testing, arkitektur-del som ville gjort det enklere å forstå prosjektet og produktet som er laget, i en større grad enn det allerede er.

---

## Læringsutbytte

<a id="l-ringsutbytte-piper"></a>
**Reviewer Piper:**

> Siden det er deres første prosjekt så er det veldig godt jobbet. Jeg ser veldig mange kommentarer over alt, som tyder på at dere har brukt AI - som er greit for prosjektet, men om dere ikke kan så mye fra før så vet jeg ikke hvor mye dere faktisk har lært av å få kode generert. Sett dere litt inn i arkitektur "best principles", lag komponenter fordi de er gjennbrukbare, separer css fra komponentene, og utnytt API'et litt bedre.

---

## Responsivt design

<a id="responsivt-design-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Layouten på siden fungerer som forventet på datamaskin og fungerer også nesten som forventet på mobile enheter. 
> - Teksten og innholdet er lesbar og skalert på riktig måte.
> - God bruk av Flexbox for tilpasning ved bruk av større og mindre skjermer
> 
> Forbedringspotensiale:
> - Selve bildet av hver enkelt by skaleres ikke på riktig måte ved bruk av mobil enhet.
> 
> Oppsummert:
> - Appen er responsiv og fungerer som forventet på datamaskin, noen mindre detaljer ved bruk av mobil og nettbrett kunne vært utbedret. 
> 
> 

<a id="responsivt-design-emery"></a>
**Reviewer Emery:**

> Designet er veldig fint og ryddig, og det fungerer godt både på telefon og PC. Layouten tilpasser seg skjermstørrelsen.

<a id="responsivt-design-jordan24"></a>
**Reviewer Jordan24:**

> Om responsivt design gir gruppa selv inntrykk for at kravet innfris, slik de beskriver under Progresjon og dokumentasjon. Jeg stusser imidlertid på hvordan gruppa kan vurdere mobiltilpasningen, da den virtuelle maskinen ikke virker til å være satt opp. For å bruke applikasjonen må jeg kjøre prosjektet lokalt på datamaskin, og jeg dermed ikke vurdert hvordan applikasjonen tilpasser seg mobiltelefon.
> 
> Applikasjonen slik den vises på min PC \(Lenovo yoga slim 7\), er likevel både ryddig og godt tilpasset et desktop-layout, i henhold til gruppas beskrivelse.
> 
> 
> 

<a id="responsivt-design-alex"></a>
**Reviewer Alex:**

> 
> Siden ser svært bra ut på datamaskin. Hele hele siden fylles med nettsidens komponenter!
> 
> På utvidet skjerm, fylles kun halve skjermen. Nettleseren fungerer fint, men ser veldig tom ut på bunden. 
> 
> På mobil er bildene for store, brukeren må scrolle til høyere for å se resten av bildet. Den passer ikke inn i region-card. Knappen “forrige” er større enn “neste”, og pilene er plassert ulikt i boksene. 
> 

<a id="responsivt-design-alice10"></a>
**Reviewer Alice10:**

> Responsiviteten treffer kravene delvis: layouten skalerer, men på mobil glir bildene ut av kortet og dekker innhold, så helheten oppleves ikke brukbar. Juster bilde-størrelser og mellomrom via media queries \(eller object-fit/max-width\) og vurder en egen desktop-versjon av menyen for å gjøre designet robust på alle flater.

<a id="responsivt-design-piper"></a>
**Reviewer Piper:**

> Ser dere bruker media-query, men når jeg tester ulike størrelser så ser applikasjonen litt rart ut. Bildet dere bruker er satt til en fast størrelse, og er ikke dynamisk i forhold til siden til størrelsen, og derfor krymper alt annet enn bildet. 
> 
> Grei bruk av flexbox, dere har brukt helt grunnleggende flexbox strategier, som gir dere et greit læringsutbytte om dere er helt nye til css. Som sagt, fiks på bildet størrelsen så vil siden bli mer responsiv til endring av skjermstørrelser.

<a id="responsivt-design-beau2"></a>
**Reviewer Beau2:**

> Jeg ser at dere har implementert mobil-først med breakpoints som er bra som er bra. På pc skalerer nettsiden veldig bra, men når jeg går på mobil oppstår det noen problemer. Den skalerer for det meste ganske greit, men bildet blir dyttet ut av siden og det oppstår overflow. Ellers veldig bra.

---

## Utforming og stiling

<a id="utforming-og-stiling-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Oversiktlig design som er rent og enkelt.
> - God struktur som er intuitiv og ikke er forvirrende. 
> - Lett for brukeren å forstå innholdet.
> 
> Forbedringspotensiale:
> - Noe simpelt og kjedelig design, kunne vært mer spennende fargetema og utforming av knapper.
> 
> Oppsummert:
> - Brukervennlig og stilrent, men noe kjedelig utforming og stil på appens knapper og tema. 

<a id="utforming-og-stiling-emery"></a>
**Reviewer Emery:**

> Den generelle utformingen av applikasjonen er oversiktlig og brukervennlig. Knappene for å bla frem og tilbake fungerer godt, favorittknappen fungerer som forventet, og funksjonen for å hoppe til et spesifikt kort \(jump to\) fungerer også bra.

<a id="utforming-og-stiling-jordan24"></a>
**Reviewer Jordan24:**

> Utformingen av applikasjonen er overordnet sett ryddig. Jeg liker særlig at det er tydelige fargekontraster, noe som gjør applikasjonens innhold godt lesbart. Når det gjelder favorittfunksjonen, hadde det etter min mening holdt å fylle stjerneknappen, eks. med gul farge, fremfor å gjøre hele bakgrunnen for den gitte byen gul. Dette oppleves noe forstyrrende. 
> 
> Navigeringsknappene kunne ellers ha vært litt smalere. 

<a id="utforming-og-stiling-alex"></a>
**Reviewer Alex:**

> Den generelle utformingen av applikasjonen, synes jeg er fin og kreativ. De ulike elementene samarbeider godt, og gir nettsiden logiske funksjoner. I tillegg til at de gjør nettleseren ryddig og gir en estetisk utforming. 

<a id="utforming-og-stiling-alice10"></a>
**Reviewer Alice10:**

> Designet er ryddig med god fargekontrast og tydelige kort, men kunne hatt bedre hierarki med mer luft mellom elementer og sterkere visuell separasjon av seksjoner.

<a id="utforming-og-stiling-piper"></a>
**Reviewer Piper:**

> Appen har et enkelt og funksjonelt design. Bildene av byene gir visuell verdi og loading-states \("Laster data..."\) informerer brukeren under data-henting. Favoritt knappen er litt gjemt, og som sagt er media query ikke helt feridg implementert. 
> 
> Ser dere har to CSS filer \(App.css og annaApp.css\) som har overlappende stiler. Dette kan skape konflikter og gjør koden vanskeligere å vedlikeholde. Gjør det om til en enkel css fil og ikke bruk navnet deres i filnavnet for å vise hvem som har laget den. Er personlig ikke fan av inline css heller, for det gjør det veldig vanskelig å maintaine. Bruk heller en egen CSS fil til hver komponent, så dere kan ha litt mer seperation of concern. 

<a id="utforming-og-stiling-beau2"></a>
**Reviewer Beau2:**

> Jeg mener dere har en veldig ren og enkel stil som løfter innholdet på en god måte enn om dere skulle ha lagd til masse form for kontraster former osv. Det er god konsistent i layouten deres når det kommer til stiling, og alt faller sammen på en god måte.
> 
> Forbedring:
> Jeg ville ha innført en root{} i css-filen deres for å enklere holde koll på hva slags farger dere bruker til de enkelte komponentene deres. Dere har allerede god konsistens, men det ville gjort det enklere og mer effektivt å sette opp stilingen.

---

## Web storage API

<a id="web-storage-api-val23"></a>
**Reviewer Val23:**

> Positivt:
> - LocalStorage og session storage fungerer som forventet og er brukt på en ryddig måte. 
> - Alle favoritter lagres via favorites.ts og blir gjenopprettet ved nye besøk
> - Filtreringsvalg beholdes også ved refresh av applikasjonen.
> 
> Forbedringspotensiale:
> - Kunne vurdert en knapp for å kunne nullstille lagret data for å unngå å måtte gjøre dette manuelt.
> - Filtrering og sortering bruker session storage, ved ny fane av applikasjonen resettes filtrene. Kunne vurdert å lagre dette i local storage for bedre brukervennlighet. 
> 
> Oppsummert:
> Alt av lagring fungerer og dekker kravene for applikasjonen, det mangler funksjonalitet for reset av lagring og finspissing av local/session storage. 
> 

<a id="web-storage-api-emery"></a>
**Reviewer Emery:**

> Bruken av localStorage er ryddig og fungerer godt for å huske brukerens valg, som om favoritter skal vises. Storage-objektet gir en enkel og sentralisert måte å lese, skrive og slette data på. Det kunne vært enda bedre å bruke generiske typer i stedet for any.

<a id="web-storage-api-jordan24"></a>
**Reviewer Jordan24:**

> Gruppa viser god bruk av localStorage for favoritter. Disse huskes gjennom ulike kjøringer på min PC. Ellers bør dere vise at dere også mestrer sessionStorage ved å lagre kortlivede, fane-spesifikke ting \(f.eks. filtrering på pris\), slik at oppgavekravet om “både localStorage og sessionStorage” oppfylles tydelig. Når jeg kjører og interagerer med applikasjonen, huskes eks. ikke filtreringsvalgene mine når jeg refresher siden.

<a id="web-storage-api-alex"></a>
**Reviewer Alex:**

> localStorage brukes i BoligPrisHeatmap.tsx, favorites.ts og storage.ts. I favorites.ts, tas funksjonen saveFavorites\(\) for å lagre favoritter i localStorage.  loadFavorites\(\) leser favoritter fra localStorage og returnerer et Set. toogleFavorites\(\) endrer favorittstatus og lagrer resultatet tilbake i localStorage. I BoligPrisHeatmap.tsx brukes localStorage til å lagre filtre som makspris og «vis kun favoritter». Jeg klarer ikke å finne ut hvor i koden storage.ts blir brukt. sessionStorage blir ikke brukt i nettleseren. En ide kunne ha vært å implementere den i filtrering for «Maks pris per kvm» slik at den er tom når brukeren reloader nettsiden. 

<a id="web-storage-api-alice10"></a>
**Reviewer Alice10:**

> LocalStorage brukes hensiktsmessig for å lagre favoritter og brukervalg som skal persistere mellom sesjoner. Implementasjonen med separate utility-funksjoner for å håndtere favoritter viser god organisering. Kunne hatt bedre feilhåndtering ved localStorage-feil og vurdert sessionStorage for midlertidige brukervalg som ikke trenger å persistere.

<a id="web-storage-api-piper"></a>
**Reviewer Piper:**

> Favoritter lagres i localStorage med try-catch for feilhåndtering, som er bra.
> 
> Dere har inkonsistente storage-patterns med tre forskjellige tilnærminger i samme prosjekt. Dette skaper forvirring og vedlikeholdsproblemer. Ta heller å standardiser på én localStorage-abstraksjon. Lag en generisk storage-utility som håndterer all localStorage-interaksjon konsistent.

<a id="web-storage-api-beau2"></a>
**Reviewer Beau2:**

> Dere bruker localStorage for å lagre favoritter som da hentes ved oppstart, bra! 
> 
> Forbedring:
> Vurder å implementere bruken av sessionStorage for å lagre enkle UI inputs som f.eks  om menyen er åpen eller lukket osv.

---

## Bruk av git

<a id="bruk-av-git-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Brukes en egen mappe for progresjon og dokumentasjon som inneholder rapporter over tid.
> - Det brukes issues som er organisert i deloppgaver og gir god innsikt på progresjonen
> - Hver issue er koblet opp mot et spesifikt område \(logikk, favoritter, CSS, testing osv..\)
> - De fleste commits er enkle og forståelige 
> 
> Forbedringspotensiale:
> - Virker som alle issues er opprettet av samme person? Gjør det noe uklart hva enkeltmedlemmer jobber med.
> - Issues står fortsatt som Open selv om det kan virke som de burde vært stengt. 
> - Få branches gjør det uklart hva som jobbes med underveis i prosessen og navngivning av branches er utydelig.
> 
> Oppsummert:
> Det er mulig å følge arbeidsflyten om man bruker rapportene ´´+ GIT i kombinasjon og det er generelt ok bruk av issues, branching og pull requests. Savner at flere bidrar med issues og det virker som det meste er gjort under noen få branches. Mangler noe mer utfyllende informasjon på pull requests og mer beskrivende titler. 
> 

<a id="bruk-av-git-emery"></a>
**Reviewer Emery:**

> Bruken av Git er generelt ryddig, med både issues og branches som har gode og beskrivende navn. Date eneste er at ingen av issue-ene er stengt, noe som gjør det vanskelig å få oversikt over hva som faktisk er ferdig.

<a id="bruk-av-git-jordan24"></a>
**Reviewer Jordan24:**

> Gruppa har brukt hyppige pull requests, noe som er bra. Samtidig gjør gjenbruk av branches og manglende koblinger til issues at prosessen blir vanskelig å følge. En anbefaling er at gruppa begrenser seg til èn branch per issue, og at pull requests lukker relevante issues. Ellers er det god praksis at branchene nummereres ihht. issue-nummer. Gruppa bør og vurdere å bruke flere mindre, men mer spesifikke issues fremfor et fåtall store. Et tips for å begrense omfang av issues, er å se på hvor mange endringer dere faktisk commiter i en pull request.
> 
> Gruppa kan og vurdere å se på bruk av såkalte "conventional commits" for å gjøre commitsene enklere å sette seg inn i.  Noen ganger skriver dere i commit-meldingen at "nå fungerer denne funksjonen perfekt", eller bare "yeeee ferdig" osv., uten å skrive hva dere faktisk har endret på i koden. Det gjør det vanskeligere for andre å sette seg inn i endringene. I tillegg inneholder noen commiter endringer som gjerne kunne vært committet hver for seg, eks. all HTML-kode hittil. Hyppigere bruk av commits vil gjøre det enklere å følge utviklingsprosessen, og forstå hva som faktisk blir gjort underveis. 
> 
> Bruken av git er ikke direkte feil, men har forbedringspotensiale og kan tyde på uoversiktlighet. Dette er ment som konstruktiv kritikk, da jeg selv har sett nytte i slike tiltak. Det viktigste er likevel at gruppa opplever utviklingsprosessen som oversiktlig. 

<a id="bruk-av-git-alex"></a>
**Reviewer Alex:**

> Jeg synes issuene er korte og godt forklart. Gir god oversikt over hvilke oppgaver som har blitt utført. De korte kommentarene for hver issue, gir dypere innsikt i hvilke oppgaver som har blitt utført. Noen av commit meldingene kunne ha vært mer informative, istedenfor en kort tittel som «dette fungerer». Gjør det lettere å backtracke og gir informasjon om hva som har blitt utført. 

<a id="bruk-av-git-alice10"></a>
**Reviewer Alice10:**

> Git-historikken viser en aktiv utviklingsprosess med over 20 pull requests og systematisk bruk av branching. Commit-meldingene er noen ganger uformelle \("ferdig motherfuckers"\) men viser tydelig fremgang. Gruppen bruker feature branches og merger regelmessig til main, men jeg ser ingen tydelig kobling til issues eller strukturert issue-håndtering. Utviklingsprosessen ser ut til å være mer ad-hoc enn systematisk, med mange små commits og branches som ikke følger konvensjonelle navngivningsstandarder.

<a id="bruk-av-git-piper"></a>
**Reviewer Piper:**

> Her kan det forbedres. Commit-meldinger som "ferdig motherfuckers" eller "dette fungerer" gir ikke de som går gjennom commit meldingene deres så mye informasjon. Sjekk ut conventional commits til neste gang. Branches bør også gi en beskrivelse av implementasjonen dere jobber med, ikke navnet på den som jobber i branchen. Issues er beskrivende, men det virker ikke som dere har koblet de opp til noen av branchene eller PR'ene deres. Vil anbefale å åpne en branch fra issuet dere skal jobbe med, og kall branchen noe som viser hva dere jobber med. 

<a id="bruk-av-git-beau2"></a>
**Reviewer Beau2:**

> Når det kommer til bruken av gitt har dere et godt utgangspunkt, men mye som må gås over. 
> 
> Issues:
> Først så har dere hatt en god oppdeling av arbeidsoppgaver ved hjelp av issues.
> 
> Forbedringer:
> Det viser seg at issuesene aldri har blitt "closed". Kan være fra min side, men dersom de ikke er closed er det lurt og god praksis å lukke de etter at dere har blitt ferdig med et steg i prosjektet.
> Videre ser jeg at dere har valgt å bruke labelen "enhancement" Det er god praksis, men dere kan godt ha litt mer beskrivende labels som f.eks UI, API osv.
> 
> Branches:
> Dere har flere branches med navn på hvilken komponent i koden det jobbes med. Jeg ser at dere også har et par branches med navn på personer som heller burde ha hatt navn på hva det faktisk jobbes med i den.
> 
> PR/commit:
> Dere har mange gode commit-meldinger som beskriver hva som har blitt gjort som f.eks "npm vite skeleton på plass" som er god praksis, og gjør det oversiktlig å vite hva som har blitt jobbet med.
> 
> Forbedringer: 
> Likevel har dere også et par commits der det står bare f.eks Web Kristine, det er også kommentarer som "ferdig motherfuckers" som blir en veldig useriøs fremtredelse dersom det skulle være et mer profersjonelt miljø man jobbet i.. Prøv å unngå slike til neste prosjekt.
> 

---

## Utforming og interaksjon

<a id="utforming-og-interaksjon-val23"></a>
**Reviewer Val23:**

> Positivt:
> 
> - Man får presentert ressursene en etter en samtidig som det er mulig å hoppe til en spesifikk ressurs.
> - Navigasjonen frem og tilbake på mellom resurser og navigasjon generelt på siden fungerer som forventet. 
> - Det er implementert filtrering og sorteringsfunksjonalitet som delvis fungerer
> 
> Forbedringspotensiale:
> 
> - Den ene filtreringsfunksjonen hvor man skal kunne filtrere på maks pris per kvm returnerer ingen resultater uansett verdi.
> - Filtrering er gjemt bort bak en hamburgermeny istedenfor å være fremhevet i UI
> 
> Oppsummert: 
> - Applikasjonen dekker hovedkravene godt og interaksjonen fungerer tilnærmet som forventet. Brukervennlighet kunne vært noe forbedret. 
> 
> 
> 

<a id="utforming-og-interaksjon-emery"></a>
**Reviewer Emery:**

> Applikasjonen fungerer veldig godt, og det er tydelig at alle funksjonelle krav er implementert. Kortene viser produktene på en oversiktlig måte, og brukeren kan sortere på flere måter og sette makspris, noe som gir god fleksibilitet. Det er også mulig å hoppe direkte til et spesifikt kort og bla gjennom kortene enkelt, noe som gjør navigasjonen intuitiv. Favorittknappen fungerer som forventet, og det huskes selv etter at siden reloades. 

<a id="utforming-og-interaksjon-jordan24"></a>
**Reviewer Jordan24:**

> På nettsiden presenteres ressursene \(byer med informasjon om boligpris per kvadratmeter\) tydelig og en om gangen, som gjør det lett å lese info om byene. Navigasjon med "Forrige" og "Neste"-knapper brukeren mulighet til å bla i ressursene på en enkel måte. 
> 
> Sorterings- og favorittfunksjon er implementert i henhold til kravene. Valgene huskes etter nettleseren startes på nytt igjen. Interaksjonen med sorteringsfunksjonen kan imidlertid gjøres mer intuitiv. Eksempelvis kan det med fordel tydeliggjøres at man sorterer etter pris ved å skrive "lavest/høyest pris først". Jeg synes også "Maks pris per kvm" funksjonen er lite intuitiv. Pilene oppleves for min del unødvendig når størrelsesordenen på tallene er så stor, og jeg må klikke over 50000 ganger for å kun bruke pilene. I praksis må man skrive inn makspris selv. Dette kunne dere ha tydeliggjort ved å erstatte "uten filter" med "eks. 52 000", slik at brukeren skjønner at man kan også skrive inn pris. 

<a id="utforming-og-interaksjon-alex"></a>
**Reviewer Alex:**

> Sortering mellom lavest eller høyest pris på bolig, fungerer bra. Det samme gjelder filtrering av maks pris per kvm. Her kunne det blitt lagt til funksjonalitet som tillater at menyen forsvinner dersom man trykker utenfor hamburgmenyen. Det er enkelt å bla gjennom hver enkelte ressurs en og en om gangen. Samtidig som man kan hoppe til en spesifikk ressurs. Å favorisere ulike byer fungerer godt! Byene ligger fremdeles i favoritter selv når nettleser avsluttes og startes igjen. 

<a id="utforming-og-interaksjon-alice10"></a>
**Reviewer Alice10:**

> Visningen av en region om gangen med klare navigasjonspiler og dropdown gir god kontroll, og favorittmarkeringen fungerer fint og huskes ved reload. Jeg savner likevel en egen desktop-meny og litt mer variasjon i filtrerings- og sorteringsvalgene for å oppfylle kravene fullt ut.

<a id="utforming-og-interaksjon-piper"></a>
**Reviewer Piper:**

> Dere viser en region om gangen med BoligPrisHeatmap.tsx komponenten, så dere oppfyller kravet om å presentere en ressurs per side. Dere har også en paginasjon som gir navigasjon mellom regionene med både forrige/neste-knapper, og filtrering med en dropdown-meny.
> 
> Favoritt-funksjonaliteten er implementert med localStorage og visuell feedback \(gul bakgrunn og ramme\). Filtrering og sortering er på plass med maksimalpris-filter og favoritt-toggle, samt stigende/synkende sortering.
> 
> Interaksjonslogikken er lagt i hovedkomponenten, som gir oversikt over hvordan state håndteres. Favoritter lagres og huskes mellom økter, så oppgaven er besvart riktig.

<a id="utforming-og-interaksjon-beau2"></a>
**Reviewer Beau2:**

> Dere følger kravene på en veldig god måte hvor jeg kan bla gjennom kortene, med navn pris og favorittknapp. Videre har dere enkle navigasjonsknapper , og kjekt å ha både sortering av lavest/høyest sammen med hvor stor prisen er i samme burgermeny, veldig ryddig. Favorittknappen deres er lett å se og bruke, liker spesielt at bakgrunnen endrer seg.
> 
> Forbedringer:
> Jeg savner en litt bedre designet tomtilstand dersom ingen av boligprisene går etter filtreringene. Få neste/forrige-knappene og dropdownen til de ulike regionene til å fortsatt holde seg på plass der de er dersom det er et bilde som vises. Jeg ville også ha hatt en lett tilgjengelig "reset-filter" knapp som gjør det enklere å slette egen input i stedet for å manuelt viske ut prisen i filteret.

---

## React

<a id="react-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Hooks brukes på en hensynsfull måte for å håndtere dataflyten
> - Props og state brukes som forventet for de ulike komponentene
> - Det brukes en egen mappe for de ulike komponentene som er ryddig og strukturert.
> 
> Forbedringspotensiale:
> - Noe av koden for logikken og visningen blandes i samme komponenten. Noe forvirrende.
> - Litt få komponenter om man ønsker å skalere videre
> 
> Oppsummering:
> God og ryddig bruk av React som møter kravene, men mangler et klart skille mellom logikken og presentasjon i koden samt at det kunne vært ønskelig med litt flere mindre komponenter. 

<a id="react-emery"></a>
**Reviewer Emery:**

> React-bruken er ryddig og oversiktlig. State og props håndteres konsekvent, og hooks som useState, useEffect og useQuery brukes hensiktsmessig. Komponentene er godt organisert i filer.

<a id="react-jordan24"></a>
**Reviewer Jordan24:**

> React-koden deres er godt strukturert med egne mapper for components/ og utils/, og dere bruker props fint i Header for å styre filter og sortering.  Her er noen forbedringer som kan gjøre løsningen mer robust og ryddig: 
> 
> Ha bare én QueryClientProvider \(i main.tsx\), og vurder å lagre valgt region som code i stedet for index for å unngå feil når data filtreres. Bruk useMemo til å cache filtrering og sortering så det ikke beregnes unødvendig ofte. Det er lurt å samle all local/sessionStorage-bruk i én helper og legge noe i sessionStorage \(for eksempel filtrering\) for å dekke kravene. Til slutt kan dere rydde vekk ubrukte returverdier og bruke "nb-NO" i toLocaleString. Dette vil gi dere en mer tilgjengelig, vedlikeholdbar og profesjonell React-app.

<a id="react-alex"></a>
**Reviewer Alex:**

> Gruppen tar i bruk props, state og hooks godt. Props er brukt i Header.tsx. Det er tydelig i koden hvor props blir tatt i bruk, og implementeringen er korrekt. Props-komponentene mottar alt som treng utenfra, for eksempel tar HeaderProps\(\) inn nødvendige komponenter utenifra, og i selve funksjonen Header\(\) pakkes de ut.  State blir brukt i BoligPrisHeatmap.tsx og Header.tsx. Hooks er funksjoner som React tilbyr for å håndtere state. Alle hooks begynner med use, et eksempel er useState. Gruppen tar i bruk useState korrekt. I for eksempel Header.tsx, brukes useState til å holde styr på om hamburger-menyen skal vises eller ikke for brukeren. Funksjonen setMenuOpen\(\) brukes for å oppdatere visningen av hamburgmenyen. 

<a id="react-alice10"></a>
**Reviewer Alice10:**

> Komponentstrukturen er godt organisert med separate filer for hver komponent og tydelig separasjon av ansvar. State management er solid implementert med useState hooks og proper prop drilling mellom komponenter. Bruken av useEffect for side effects og localStorage-integrasjon viser god forståelse av React lifecycle. Kunne hatt bedre custom hooks for å redusere duplisering av logikk mellom komponenter.

<a id="react-piper"></a>
**Reviewer Piper:**

> Funksjonelle komponenter og hooks brukes korrekt. BoligPrisHeatmap komponenten håndterer mye funksjonalitet \(navigasjon, filtrering, sortering, favoritter\) på en strukturert måte.
> 
> State management med useState og useEffect for localStorage-synkronisering er riktig implementert. Komponentene har klar ansvarsfordeling og props er godt typet.
> 
> Komponentene er organisert i egne filer med tilhørende CSS, som gir god modularitet.

<a id="react-beau2"></a>
**Reviewer Beau2:**

> Jeg synes dere har brukt en veldig god seperasjon med visningslogikk i BoligprisHeatmap, kontroller i Header, API i api/fetch.ts. Dere løser også state enkelt med sortering, filter, favoritter og props deles tydelig til header.
> 
> 

---

## Generell vurdering av løsninger

<a id="generell-vurdering-av-l-sninger-jordan24"></a>
**Reviewer Jordan24:**

> Slik jeg vurderer prosjektet deres, opplever jeg at dere har vesentlige mangler. Eksempelvis Virtuell Maskin, responsivt design som jeg ikke får vurdert, manglede session storage, node-modules mappen som ligger på main og hensiktsmessig bruk av git for å nevne noe. 
> 
> Når det er sagt, er dere på god vei! Basert på hvor dere skriver at dere er i utdanningsløpet deres, antar jeg at dere har lite erfaring med slik utvikling fra før. Jeg håper \(og tror\) at dere har lært mye allerede, og læringskurven er kanskje bratt. Dere velger selvfølgelig selv hvilke av mine tilbakemeldinger dere vil forholde dere til, men det er ment som konstruktiv kritikk jeg selv har hatt nytte av å få på et tidspunkt i eget løp!
> 
> Lykke til med neste prosjekt!

<a id="generell-vurdering-av-l-sninger-piper"></a>
**Reviewer Piper:**

> Dere har forsåvidt gjort det oppgaven ber om, men det er akkurat nok til å si at det er gjort. Jeg savner litt mer funksjonalitet, vil kunne gjøre søk for eksempel, og se mer enn 4 byer. Om dere først tenker å kun vise 4 byer, vis hvertfall litt mer informasjon om hver by, som dere kan få fra å kalle API'et. Akkurat nå hardkoder dere hva som skal vises, basert på hvilken by som vises. Dette kan dere bruke API til for å vise mer kunnskap. Samt. er git historikken veldig vanskelig å sette seg inn i, og det er oversvømt av kommentarer som gjør det vanskelig å lese og maintaine koden. Fiks på disse tingene, så blir det veldig bra!

---

## Testing

<a id="testing-val23"></a>
**Reviewer Val23:**

> Positivt:
> - Komponentene testes med både props og med rendering
> - Snapshot-testing er blitt implementert på en ryddig måte
> - Tester er lagret i en egen mappe som gir god struktur
> 
> Forbedringspotensiale:
> - Interaksjoner blir ikke testet, som f.eks. favoritter, filtrering osv.
> - Testene kjøres ikke mot ekte API
> - Edge cases blir ikke testet på noen måte
> 
> Oppsummering:
> Testing er implementert og er forståelig og ryddig, mangler litt testing i form av API-mocking og funksjonstesting.

<a id="testing-emery"></a>
**Reviewer Emery:**

> Bruken av snapshots for Header gir kontroll på UI-endringer, mens BoligPrisHeatmap-testene dekker både API-data, navigasjon mellom regioner og favorittfunksjonalitet. Mocking av fetchRegionData sikrer at testene ikke avhenger av faktiske REST-kall, noe som gir stabile tester. Bra.

<a id="testing-jordan24"></a>
**Reviewer Jordan24:**

> Dere har en god start også på testing. Dere mocker API-et riktig etter min forståelse, og har tester som sjekker visning, blaing og favoritt av/på. I tillegg har dere en snapshot for Header.
> 
>  For å gjøre testene mer solide kan dere pakke komponenter som bruker React Query inn i en QueryClientProvider i testene, legge til egne tester for loading og error. Dere kan også bruke userEvent i stedet for fireEvent \(dette er bare mer realistisk\), og sjekke tilgjengelighet \(eks. at favorittknappen får aria-pressed og at menyknappen toggler aria-expanded/aria-controls\). Videre kan dere mocke localStorage for å verifisere at riktige nøkler skrives/leses. Suppler ellers gjerne snapshot med konkrete sjekker på filtrering/sortering og navigasjon. 
> 
> For responsivt design, skriv kort i README hva dere har testet manuelt. Dette mangler per nå slik jeg leser dokumentasjonen 

<a id="testing-alex"></a>
**Reviewer Alex:**

> Gruppen har opprettet 2 tester. BoligPrisHeatmap.test.tsx og Header.tsx. Vitest tas i bruk i begge testene og Snapshot-testing brukes i Header.test.tsx. Mocking brukes for å simulere en funksjon eller objekt. I tillegg til å unngå faktis REST API kall når testene kjører. Gruppen har testet applikasjonen manuelt for responsivt design, blant annet gjennom «kan legge til og fjerne favoritt» i BoligPrisHeatmap.test.tsx.  I denne testen simuleres et klikk på favoritt-knappen, og verifiserer at et klikk endrer ikonet fra en tom stjerne til en fylt stjerne og tilbake. Nettsidens responsivt design undersøkes også i «Oppdatere når man blar til neste region». 
> 
> Snapshot brukes i Header.test.tsx. Header.test.tsx.snap er selve snapshot-filen. Ved første testkjøring av Header.test.tsx genrer Vitest et snapshot som lagres automatisk i Header.test.tsx.snap. Ved fremtidig testkjøring sammenlignes testresultatene med dette snapshotet. Header.test.tsx renderer komponenten til et virtuelt DOM-miljø, og henter hele DOM-strukturen som et fragment. Fragmentet sammenlignes mot snapshoten lagret i Header.test.tsx.snap. Gruppens tester samsvarer med mine utprøvinger.
> 

<a id="testing-alice10"></a>
**Reviewer Alice10:**

> Gruppen har implementert snapshot testing og komponenttesting med mocking av API-kall, men testene feiler på grunn av manglende test-konfigurasjon. Snapshot-testen for Header-komponenten er godt implementert, og BoligPrisHeatmap-testen viser god bruk av mocking for å unngå faktiske API-kall. Testene dekker grunnleggende funksjonalitet som favorittmarkering og navigasjon, men mangler test-konfigurasjon for å kjøre riktig. Ingen bevis på manuell testing av responsivt design er dokumentert, og testene samsvarer ikke med min utprøving da de ikke kjører.

<a id="testing-piper"></a>
**Reviewer Piper:**

> Minimalt med tester, og mangler et "test" script i package.json. Savner å kunne kjøre testene med npm test.
> 
> Ingen integrasjonstester, ingen API-mocking strategi, ingen edge-case testing.
> 
> Til neste gang, legg til test script, utvid testdekning, implementer integrasjonstester. Husk å mocke API-kall. Test for edge cases og error scenarioer.
> 

<a id="testing-beau2"></a>
**Reviewer Beau2:**

> Dere har gode tester som dekker kravene som har blitt satt. Det er god bruk av snapshots og komponenttester.
> Bruker mocking og favorittlogikken testes som er bra og går også under kravet.

---

