# Java XI — Katalogu i parë me React

## Realizimi
App menaxhon kërkimin me useState. FilterBar merr vlerën dhe setter-in përmes props. ActivityCard merr objektin activity. Lista filtrohet gjatë renderimit dhe shfaqet me map dhe key. Nuk përdoret manipulim manual i DOM-it në komponentë.

## Hapja
Kërkohet Node.js 20.19+ (ose 22.12+). Nga folderi JavaXI:

```sh
npm install
npm run dev
```
Hap URL-në që tregon Vite. Për kontroll: `npm run build`.

## Testet
| Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Kërkim bosh | 8 aktivitete | 8 (test i logjikës) |
| POSTER | 1 aktivitet | 1 (test i logjikës) |
| zzzz | 0 aktivitete, mesazh bosh | 0 (test i logjikës); UI për verifikim në browser |
| Ndrysho titullin në data.js | Kartela pasqyron titullin | Për verifikim në browser |

## Reflektim
Props bartin të dhëna ndërmjet komponentëve; state ruan kërkimin. Kur state ndryshon, React rirenderon listën pa manipulim manual të DOM-it. Pyetja e saktë e reflektimit nuk ishte përfshirë në ZIP; ky është reflektim orientues.

## AI dhe burimet
Materialet e ushtrimeve Java XI. Kjartesimi dhe shpjegimi Claude AI
