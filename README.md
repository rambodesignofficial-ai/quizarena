# StudieSlim — Bestandsoverzicht

## Alle bestanden
```
index.html        Startpagina
quiz.html         Quizselectie + quiz spelen + resultaten
quiz.js           Alle quiz-logica (DUO & Studiefinanciering)
results.html      Resultaten + ranglijst
team.html         Teampagina
main.css          Globale stijl (licht Apple-thema)
quiz.css          Quiz-specifieke stijl
```

## Foto's toevoegen
Zet de foto's in dezelfde map als de HTML-bestanden.

| Bestandsnaam          | Pagina            | Wat                        |
|-----------------------|-------------------|----------------------------|
| logo.png              | Alle pagina's     | Logo in de navigatiebalk   |
| hero.jpg              | index.html        | Studenten / campus         |
| duo.jpg               | index.html        | DUO gebouw of studenten    |
| illustratie.jpg       | index.html        | Sidebar illustratie        |
| basisbeurs.jpg        | quiz.html (Raman) | Informatiepagina foto      |
| ovkaart.jpg           | quiz.html (Efe)   | Informatiepagina foto      |
| sidebar.jpg           | quiz.html         | Sidebar foto               |
| basisbeurs-thumb.jpg  | results.html      | Kaartfoto quiz 1           |
| ovkaart-thumb.jpg     | results.html      | Kaartfoto quiz 2           |
| resultaat-1/2/3.jpg   | quiz.html         | Resultatenkaartjes         |
| foto-raman.jpg        | team.html         | Profielfoto Raman (88x88)  |
| foto-efe.jpg          | team.html         | Profielfoto Efe (88x88)    |
| teamfoto.jpg          | team.html         | Foto van jullie samen      |

## Logo vervangen
Zoek in de HTML naar `<!-- Vervang door: <img src="logo.png"` en volg de instructie.

## Vragen aanpassen
Open `quiz.js` en zoek het object `QUIZZES`. Vragen staan in `questions: [...]`.
Elke vraag heeft: `q` (vraag), `opts` (4 opties), `correct` (index 0-3), `explain` (uitleg).

## Leaderboard
Scores worden opgeslagen in localStorage van de browser.
