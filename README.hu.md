# 🔳 Szudoku (Sudoku)

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos Szudoku **React 18**, **Vite** és **TypeScript** alapokon: klasszikus 9×9-es rács, négy szint, amelyet **a megoldáshoz szükséges
emberi technikák** határoznak meg (nem a megadott számok száma), ceruzajegyzetek, hibaellenőrzés, segítség és visszavonás. Minden feladványnak
pontosan egy megoldása van, és logikával megfejthető. A játékmotor tiszta, teljesen tesztelt modul (megoldó, technikák, értékelő, generátor).
Önállóan is fut, **és** a **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** huszonégy játékának egyike.

[![CI](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Sudoku-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Szintek](#-szintek)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is beépül. A mellékelt [`src/arcade/`](./src/arcade) készleten keresztül közös a dizájnrendszerük, a pontozásuk és a mentési formátumuk.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ Dáma | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 **Szudoku** (ez a repó) | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Stratégia |
| 🀫 Mahjong pasziánsz | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Logikai |
| 🔤 Szókitaláló | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Szójáték |
| ⭕ Malom | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Stratégia |
| 🎲 Kockapóker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Kocka |
| 🚀 Rakétavédelem | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Lövöldözős |

## ✨ Funkciók

- 🔳 **Klasszikus 9×9-es Szudoku**: minden sor, oszlop és 3×3-as doboz az 1–9 számokat egyszer tartalmazza; minden feladványnak egy megoldása van, találgatás nélkül
- 🧠 **Négy szint technika szerint értékelve**: Könnyű (egyetlen jelölt), Közepes (párok, mutató, doboz–sor), Nehéz (hármasok, X-wing), Mester (ezeknél nehezebb); az értékelő a legkönnyebb technikával kezd, a szint a szükséges legnehezebb
- ✏️ **Ceruzajegyzetek**: jegyzet mód gomb Be / Ki jelzéssel és **✓** ikonnal (az **N** billentyű is); a beírt szám eltűnik a sora, oszlopa és doboza jegyzeteiből, a Visszavonás pontosan visszahozza
- ✅ **Hibák ellenőrzése** (alapból ki): a rossz számok áthúzva és ⚠ jellel, mindegyik 100 pontba kerül
- 💡 **Segítség** (150 pont/db) és korlátlan **visszavonás** (**Z** / **Ctrl/Cmd+Z**)
- 👁️ **Színtévesztőknek is jó**: a kijelölt mezőnek vastag kerete van, az egyező számok alá vonal kerül, a rossz számok áthúzva és ⚠-val, a sor/oszlop/doboz csak halvány árnyalat; semmi sem csak a színen múlik
- 📱 **Telefonbarát**: számbillentyűk és jegyzet-kapcsoló, minden mező valódi gomb; a rács kerete sosem görgeti az oldalt
- 📖 **Szabályok** gomb: cél ábrával (egy sor, egy oszlop és egy doboz, amelyből ugyanaz a szám hiányzik), hogyan játssz, a szabályok, pontozás minden számmal, fogas mód és telefonon az érintős irányítás
- 🏁 **Befejezés**: megerősítés után lezárja a feladványt; a mutatott pontszámot rangsorolja (megoldatlan feladványnál 0)
- ⛶ **Teljes képernyő**: a játék kitölti a képernyőt (iPhone-on teljes képernyős elrendezés; Megosztás → Főképernyőhöz adás elrejti a böngészősávokat)
- 🏆 **Egységes arcade-pontozás**: a megoldott feladványt egyszer rögzíti; a legjobb eredmény és a játékszám közös a portállal
- ⏸️ **Szünet** (P / Esc, vagy automatikusan, ha az oldal elrejtődik) elrejti a rácsot és megállítja az órát
- 💾 **Automatikus mentés és folytatás**: a számok, jegyzetek, hibák, segítségek és az óra túlélik az újratöltést és a lapbezárást
- 🌗 **Sötét / világos téma**, közös az összes arcade játékkal (**T**)
- 🌍 **Három nyelv**: angol, magyar (Szudoku) és német (Sudoku); váltás a felső sávban vagy a beállításokban (`?lang=en|hu|de` is); játék közbeni váltás megtartja a feladványt
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból ki (vagy `?dental=1`), közös az egész arcade-ban: minden 3×3-as dobozban és a dobozvonalak keresztezésénél zápfog, a rács klinikakék; a számok sima számok maradnak
- 🤖 **Bemutató mód** (`<SudokuDemo />`): a valódi motoron old meg egy könnyű feladványt, 500 ms-onként egy számot, előtte röviden mutatja a jegyzeteket
- ⌨️ **Billentyűzet-első és akadálymentes**: a nyilak mozgatják a kijelölést, minden mezőnek van címkéje (`1. sor, 3. oszlop, szám: 4, adott`)
- 🧪 **Tesztelt**: megoldó, technikák, értékelő, generátor, puzzle-bank, pontozás, játékállapot és visszavonás, a mentés ellenőrzője, szabályok, fogas mód, nyelvek, érintés és a bemutató

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Sudoku-Game.git
cd Sudoku-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív útvonalakat használ, így a `dist/` bármely almappából kiszolgálható.

## 🧠 Szintek

| Szint | Szükséges technikák | Megadott számok | Forrás |
| --- | --- | --- | --- |
| Könnyű | rejtett és meztelen egyesek | 36–46 | menet közben generált |
| Közepes | + párok, mutató, doboz–sor | 30–35 | menet közben generált |
| Nehéz | + hármasok, X-wing | 24–32 | 200 feladványos bank |
| Mester | a fentieknél több | 24–30 | 200 feladványos bank |

A Nehéz és a Mester feladványok előre generált, ellenőrzött bankból jönnek (az `npm run gen:bank` determinisztikusan újraírja, kb. 40 mp).

## ⌨️ Irányítás

| Bevitel | Művelet |
| --- | --- |
| 🖱️ Kattintás egy mezőre | Kijelöli |
| **← → ↑ ↓** | A kijelölés mozgatása |
| **1**–**9** | Szám beírása (jegyzet módban jegyzet) |
| **Backspace** / **Delete** / **0** | Törlés (előbb a szám, aztán a jegyzetek) |
| **N** | Jegyzet mód be / ki (a számbillentyűk gombja ugyanezt teszi) |
| **Z** / **Ctrl/Cmd+Z** | Visszavonás |
| **H** | Segítség |
| **Szóköz** / **Enter** | Indítás · folytatás · új játék |
| **P** / **Esc** | Szünet / folytatás |
| **R** | Új feladvány (játék közben előbb rákérdez) |
| **T** | Sötét / világos téma váltása (önálló oldalon) |

A gyorsbillentyűket figyelmen kívül hagyja, ha űrlapmezőbe gépelsz vagy Cmd/Ctrl/Alt van lenyomva (kivéve a Ctrl/Cmd+Z-t). Az **R** *Új feladvány* marad, ezért a **Szabályok** ablakot csak a gombja nyitja.

### 📱 Telefonon

Koppints egy mezőre, majd egy számra a számbillentyűkön. A **Jegyzet mód** kis ceruzajegyzetekre váltja a billentyűket (a jelzés Be / Ki). A Visszavonás és a Segítség a Feladvány panelen van; a **Teljes képernyő** mindent elrejt a játékon kívül, a **Szabályok** pedig *Mobilon* szakaszban mindezt leírja.

## 🎯 Pontozás és statisztika

Csak a megoldott feladvány kerül a ranglistára.

```
pont = kerekít(alap × korlát(célidő ÷ idő, ¼, 1)) − 100 × hiba − 150 × segítség      (soha nem negatív)
```

| Szint | Alap | Célidő | Legkisebb alap (nagyon lassan) |
| --- | --- | --- | --- |
| Könnyű | 500 | 8 perc | 125 |
| Közepes | 1 000 | 15 perc | 250 |
| Nehéz | 2 000 | 25 perc | 500 |
| Mester | 4 000 | 40 perc | 1 000 |

A hibák csak a bekapcsolt *Hibák ellenőrzése* mellett számítanak; ha játék közben kapcsolod be, a rácson már ott lévő minden rossz szám 100 pontba kerül (minden bekapcsoláskor újra), így nem lehet vele ingyen kijavítani a megoldást. Az idő előtti befejezés 0 pontot ér. A Szudoku arcade-szintű pontplafonja 4 000 (egy hibátlan Mester).
A **Befejezés** oldalon belüli megerősítés után zárja le a feladványt (`finished` kimenetel); az eredménykártya *Idő előtt befejezve* feliratot mutat, a mentés törlődik.

A statisztikasáv mutatja: **Pont**, **Legjobb**, **Hibák**, **Segítségek**, **Idő**. Minden befejezett feladványt a készlet rögzít az `arcade.stats.sudoku` alatt.

## 💾 Automatikus mentés és folytatás

A munkamenet a feladvány magja (seed), a számok, a ceruzajegyzetek, a hibák és segítségek száma és a játékidő (kulcs: `arcade.session.sudoku`, séma-verziózott),
szigorú ellenőrzővel. Nagyjából másodpercenként menti, az oldal elrejtésekor és kilépéskor, de csak az első beírt szám vagy jegyzet után.
Újratöltéskor **Üdv újra** kártya jelenik meg, a feladvány szünetel. A megoldott feladvány sosem áll vissza, így kétszer sem rögzíthető; az *Elmentve* jelvény melletti **Elvetés** törli a mentést.
Az utolsó szint és a hibaellenőrzés választása megmarad (`sudoku.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { SudokuGame, SudokuDemo } from '@arcade/sudoku';

<SudokuGame
  embedded                                   // az oldalcím elrejtése; a portál mutatja
  onGameOver={(score, info) => submitScore('sudoku', score, info)}  // 0-nál több pontos játékok és minden Befejezés ({ finished: true }, 0-nál is)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // minden befejezett feladvány
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<SudokuDemo active={cardIsVisible} />  // bemutató mód a nyitóoldalon
```

Mindkét komponens a közös `ArcadeGameProps` / `ArcadeDemoProps` szerződést követi (`src/arcade/types.ts`).
Állapotok: `idle` egy látogatás első feladványa előtt (Indítás kártya), `running` amíg játszol, `paused` szünet alatt (vagy
visszaállítás után, vagy amíg az oldalon megjelenő megerősítés vagy a Szabályok ablak nyitva van), `gameOver`, ha a feladvány megoldva vagy befejezve.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai és komponenstesztek) |
| `npm run check` | lint → typecheck → test → build (ezt futtatja a CI) |
| `npm run gen:bank` | A Nehéz / Mester bank újraírása (determinisztikus, kb. 40 mp; nem része a `check`-nek) |

## 🏗️ Felépítés

```
src/
  arcade/                 a mellékelt Zoltan's Arcade készlet — itt ne szerkeszd (lásd a README-jét)
  logic/                  tiszta játékszabályok, React nélkül
    grid.ts               Grid (81 szám), egységek, társ-mezők, beolvasás / kiírás
    solver.ts             countSolutions, solve (bitmaszkos DFS)
    techniques.ts         ceruzajegyzet-állapot és az emberi technikák, findStep / applyStep
    grader.ts generator.ts rng.ts   értékelő (a feladvány technikai szintje), generátor, magos véletlenszámok
    bank/                 ellenőrzött Nehéz / Mester feladványok
    play.ts scoring.ts session.ts   játékállapot jegyzetekkel és visszavonással, pontozás, a mentés alakja és ellenőrzője
  components/             Grid, StaticGrid (bemutató), MolarLayer, NumberPad, Setup, DentalToggle
  rules.tsx               a Szabályok ablak szakaszai és az egységek ábrája (a számok a pontozó függvényekből)
  demo/SudokuDemo.tsx     bemutató mód a nyitóoldalon
  SudokuGame.tsx          a beágyazható játék (ArcadeGameProps)
  i18n.ts                 en / hu / de szövegek
  App.tsx                 önálló oldal: <ArcadeShell><SudokuGame/></ArcadeShell>
  main.tsx                belépési pont; egyszer tölti be a közös arcade.css-t
  index.ts                az Arcade-Game-Center által használt csomagbelépő
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), a [Magatartási kódex](./CODE_OF_CONDUCT.md) és a [SECURITY.md](./SECURITY.md).
A közreműködők listája a [CONTRIBUTORS.md](./CONTRIBUTORS.md)-ben, a változások a [CHANGELOG.md](./CHANGELOG.md)-ben találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Dul Zoltán

---

<p align="center">❤️-tel készítette Dul Zoltán · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>
