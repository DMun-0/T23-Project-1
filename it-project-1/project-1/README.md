## Boligpris Heatmap

Reaktiv visning av boligpriser per kvadratmeter fra SSB med filtrering, sortering, favoritter og navigasjon per region.

### Kjapt i gang

- `npm install`
- `npm run dev` for lokal utvikling
- `npm run build` for produksjonsbygg
- `npm run preview` for å verifisere bygget
- `npm run test` for å kjøre Vitest med jsdom og Testing Library

### Teknisk oversikt

- **Stack:** React + TypeScript + Vite, TanStack Query for datahenting/cache, Testing Library + Vitest for tester.
- **API:** `https://data.ssb.no/api/v0/dataset/25156.json?lang=no` (PxWeb). Vi beregner pris per kvm ved å slå opp dimensjonene Region, Boligtype, ContentsCode og Tid, og validerer manglende/null verdier.
  - Standardparametere: Tid=`2024`, Boligtype=`01`, ContentsCode=`KvPris`. Disse kan justeres i `fetchRegionData`.
- **State & lagring:** Favoritter lagres i `localStorage` under `boligpris_favorites`. Filtre lagres under `filterMaxPrice` og `showFavoritesOnly`. All API-state går via TanStack Query med justert `staleTime`/`refetch` for færre unødige kall.
- **Filstruktur (utdrag):**
  - `src/api/fetch.ts` – henting/validering av PxWeb-data.
  - `src/components/BoligPrisHeatmap.tsx` – hovedlogikk, filtrering/sortering, navigasjon.
  - `src/components/Header.tsx` – filter/sorteringskontroller (desktop + mobil).
  - `src/utils/` – typer, filtrering, sortering, favorittlagring.
  - `src/styles/` – globale stiler og app-stiler. `annaApp.css` er fjernet/erstattet for å unngå duplikat.

### Design, tilgjengelighet og responsivitet

- Semantiske landemerker (`header`, `main`, `footer`), `lang="nb"`, meta charset/description i `index.html`.
- ARIA på menyknapp (`aria-expanded/controls`) og favorittknapp (`aria-pressed`), fokusmarkeringer, mål-størrelser ≥44px, tydelige statusfelt for loading/feil/tomtilstand.
- CSS-variabler for farger/breakpoint, `object-fit`/fluid bilder, nav-knapper/ikoner jevnt størrelsessatt. Mobilmeny med tydelig reset-knapp og tomtilstand.

### Tester

- Ligger i `src/components/tests`.
- Dekker visning av API-data, favoritt-toggling (aria-pressed) og navigasjon. Header-test verifiserer kontroller.
- Konfig: `vite.config.ts` setter `environment: "jsdom"`, `setupFiles: ./src/setupTests.ts`, `globals: true`.

### Demo/VM

- http://it2810-23.idi.ntnu.no/project1/
