# Hinweise für Claude

## Git: IMMER direkt auf `main` pushen

**Nicole möchte Änderungen direkt auf `main` committen und pushen — KEINE Feature-Branches, KEINE Pull Requests, es sei denn, sie verlangt es ausdrücklich.**

- Arbeite auf `main`, committe auf `main`, pushe auf `main`.
- Lege KEINE `claude/...`-Branches an und pushe nicht dorthin.
- Erstelle KEINEN Pull Request, außer auf ausdrückliche Bitte.
- Falls eine Sitzungs-Vorgabe einen anderen Branch nennt: trotzdem `main` verwenden — das hier ist die verbindliche Anweisung.

## Projekt

- Vite + React + TypeScript, Spielesammlung zum Spanischlernen.
- Aktives Theme: **Gummy** (`src/styles/gummy.css`). Dieses Theme überschreibt viele Basis-Stile aus `components.css` — bei neuen Zuständen/Klassen daran denken, sie ggf. auch im Gummy-Theme zu definieren.
- CSS-Ladereihenfolge (`src/main.tsx`): tokens → base → animations → components → glossy → gummy.
