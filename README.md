# Top 100 – Ranking Game

Ein Ratespiel mit 50 Top-100-Listen – allein oder lokal zu mehreren (Handy herumreichen). Läuft komplett im Browser, ohne Server oder Datenbank, und lässt sich direkt über GitHub Pages hosten.

## Spielablauf

**Einzelspieler:** Spieleinstellungen wählen (Runden, Punkte-Grenze, Modus, Bonus für die letzte Runde) → pro Runde eine zufällige Liste (keine Wiederholung) → Antwort eingeben; Treffer = Punkte nach Rang, sonst ein zweiter Versuch, dann 0 Punkte → Zwischenstand → nach der letzten Runde Schlussstand.

**Mehrspieler (Handy herumreichen):** 2–8 Namen eingeben (Reihenfolge = Zugreihenfolge, mit ▲▼ änderbar) → Einstellungen → Frage für alle → „Gib das Handy an …“ → jeder Spieler antwortet: Treffer werden nur als „AUF DER LISTE“ bestätigt (ohne Rang), bei einem Fehlversuch gibt es sofort einen zweiten Versuch → nach allen Spielern die Auflösung (Antwort, Rang, Punkte pro Spieler) → Rangliste → nächste Frage → Schlussrangliste.

- Gleiche Antworten mehrerer Spieler zählen für alle.
- Eine Antwort, die zwar auf der Liste steht, aber unterhalb der Punkte-Grenze liegt, gilt als „nicht auf der Liste“ (zweiter Versuch, kein Hinweis auf den Rang).
- Bonus letzte Runde: 1×, 2× oder 3× Punkte (gilt in beiden Modi).
- Unter jeder Frage steht klein der Stand der Daten und die Quelle.

## Sprache

Im Hauptmenü mit **DE / EN** umschalten (Standard: Deutsch; die Wahl wird gespeichert). Umgeschaltet werden alle Texte, Fragen und – wo es einen deutschen Namen gibt – die Listeneinträge. Antworten werden unabhängig von der Einstellung auf **Deutsch, Englisch, Französisch und Italienisch** akzeptiert (z. B. „Schweiz“, „Switzerland“, „Suisse“, „Svizzera“), inkl. kleiner Tippfehler und Umschreibungen wie „Oesterreich“ für „Österreich“.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, z. B. `top100-game`.
2. Im Repository auf **Add file → Upload files** klicken und den **Inhalt** dieses Ordners hochladen (also `index.html`, die Ordner `css`, `js`, `icons` und die übrigen Dateien – nicht den Ordner selbst). `index.html` muss ganz oben im Repository liegen.
3. **Commit changes** klicken.
4. **Settings → Pages** öffnen. Unter *Build and deployment* bei *Source* „Deploy from a branch“ wählen, Branch `main` und Ordner `/ (root)`, dann **Save**.
5. Nach ein bis zwei Minuten ist das Spiel erreichbar unter
   `https://DEIN-BENUTZERNAME.github.io/top100-game/`

## Auf dem Android-Handy installieren

Die Seite in Chrome öffnen, dann im Menü (⋮) **Zum Startbildschirm hinzufügen** bzw. **App installieren** wählen. Das Spiel startet danach im Vollbild wie eine App und funktioniert nach dem ersten Laden auch offline.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau der Bildschirme |
| `css/style.css` | Design |
| `js/lists.js` | Die 50 Top-100-Listen mit Quelle und Stand der Daten |
| `LISTEN.md` | Übersicht aller Listen (Titel, Frage, Stand, Quelle) |
| `js/game.js` | Spiellogik |
| `js/i18n.js` | Texte Deutsch/Englisch und Sprachumschaltung |
| `manifest.webmanifest`, `icons/` | Name und Icon für „Zum Startbildschirm hinzufügen“ |
| `sw.js` | Offline-Unterstützung |
| `.nojekyll` | Sagt GitHub Pages, die Dateien unverändert auszuliefern |

## Aufbau der Listen

Jede Liste in `js/lists.js` hat 100 Einträge; die Position im Array ist der Rang. Ein Eintrag sieht so aus:

```
"Mount Everest|Everest|Sagarmatha|Chomolungma"
```

Der erste Name wird angezeigt, die weiteren (durch `|` getrennt) werden beim Raten ebenfalls akzeptiert. Gross-/Kleinschreibung, Akzente, Satzzeichen, ein vorangestelltes „The“ und kleine Tippfehler spielen keine Rolle.

Weitere Felder pro Liste: `title`/`title_de`, `question`/`question_de`, `asof`/`asof_de` sowie `items_de` (deutsche Anzeigenamen, leer = wie Englisch).

Gleichstände: Wo die Quelle selbst geteilte Ränge veröffentlicht (Forbes, Global Peace Index, Alkoholkonsum), enthält die Liste ein Feld `ranks` mit dem offiziellen Rang pro Eintrag; gleich platzierte Einträge geben gleich viele Punkte. Sonst zählt die Reihenfolge der Quelle.

## Änderungen veröffentlichen

Geänderte Dateien einfach erneut hochladen. Damit installierte Versionen auf dem Handy sicher die neue Version laden, in `sw.js` die Zeile `CACHE_VERSION = 'top100-v4'` hochzählen (`top100-v5`, …).

## Lokal testen

Ein Doppelklick auf `index.html` reicht zum Spielen. Offline-Modus und Installation funktionieren nur über `http(s)`, z. B. mit `python3 -m http.server` im Ordner und dann `http://localhost:8000`.
