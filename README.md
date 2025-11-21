## Boligpris Heatmap
- http://it2810-23.idi.ntnu.no/project1/
- Boligpris Heatmap er en webapplikasjon som gir en visuell oversikt over boligpriser per kvadratmeter i ulike norske byer, med funksjonalitet for filtrering, sortering, favoritter og navigasjon mellom regioner. Applikasjonen er responsiv og tilpasset både desktop og mobil.

### Idé og konsept

- Navn: Boligpris Heatmap
- Type applikasjon: Visualisering av boligpriser i Norge
- Fokus: Enkel navigasjon, filtrering, sortering, lagring av favoritter
- Mål: Gi brukeren en intuitiv og oversiktlig måte å utforske boligmarkedet på

### Funksjonalitet

- Henter boligdata fra et REST API
- Filtrering på maks pris per kvadratmeter
- Visning av favorittregioner
- Navigasjon mellom regioner med forrige/neste-knapper og nedtrekksmeny
- Sortering av regioner etter pris
- Responsivt design for bruk på ulike enheter
- Lagring av filtervalg og favoritter i localStorage
- Tastaturnavigasjon og tilgjengelighet

### Teknologier

- Frontend: React + TypeScript + Vite
- Data fetching: TanStack Query
- Testing: Vitest + Testing Library
- Versjonskontroll: Git og GitHub/GitLab
- Linting: ESLint og Prettier

### Installasjon og kjøring lokalt

1. Klon prosjektet
```bash
git clone https://git.ntnu.no/IT2810-H25/T23-Project-1.git
cd T23-Project-1/it-project-1/project-1
```

2. Installer avhengigheter
```bash
npm install
```

3. Kjør applikasjonen
```bash
npm run dev
```

### Kjøring av tester

Testene er skrevet med Vitest og Testing Library.

Kjør alle tester
```bash
npm run test
```
Dette kjører testene i terminalen.

Kjør tester i watch-modus
```bash
npm run test:watch
```
Dette kjører testene kontinuerlig og oppdaterer ved filendringer.

### Bruk av KI i utviklingen

Vi har brukt KI-verktøy som GitHub Copilot, ChatGPT og Perplexity AI for å hjelpe med koding, feilretting, og problemløsning underveis i prosjektet. Det har vært nyttig for kodeforslag, refaktorering og håndtering av merge-konflikter.