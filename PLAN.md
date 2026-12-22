# Entwicklungsplan: CabinMed Assist

Ziel: eine mobile-first, web-first Kommunikations- und Dokumentationshilfe für medizinische Notfälle an Bord. Zuerst entsteht eine offline-fähige Web-App; iOS- und Android-Pakete folgen über Capacitor. Dieser Plan beschreibt die Umsetzung, nicht bereits vorhandene Funktionen.

## Phase 1: Projekt-Setup & Grundgerüst

- [x] Vite mit React und TypeScript initialisieren; Tailwind CSS und `lucide-react` einrichten.
- [x] Mobile-First-Layout, Navigation zwischen Screens und klare Komponenten-/Datenstruktur anlegen (zunächst Platzhalter-Screens).
- [x] `vite.config.ts` mit relativem Asset-Pfad und für den späteren Capacitor-Export geeignetem Build-Ordner konfigurieren.
- [x] Offline-App-Shell und Assets per Service Worker nach erstem Online-Laden für weitere Starts cachen (Produktions-Build).
- [ ] Offline-/Flugmodus-Verhalten auf echten Geräten testen (siehe auch Phase 5).
- [x] Zustandsmodell und `localStorage`-Helper für Eingaben/Vitalwerte-Verlauf mit Wiederherstellung, Validierung und Fehlerbehandlung bei vollem Speicher vorbereiten (Eingabeoberflächen folgen in Phase 3).
- [x] Datenschutz im Grundgerüst berücksichtigen: keine automatische Datenübertragung oder sensiblen Logs; lokaler Reset mit vorläufiger Bestätigung (eigener Dialog folgt in Phase 4).

## Phase 2: Spracharchitektur & Flaggen

- [x] Zentrale Datei `src/data/translations.ts` für `de`, `en` und `ja` anlegen; UI-Texte, sechs SKMEL-Fragenblöcke, Antwortoptionen und Crew-Zusammenfassungen konsistent typisieren.
- [x] Unvollständige Übersetzungen beim TypeScript-Build erkennbar machen; unbekannte Sprachcodes kontrolliert auf Englisch und unbekannte Antwort-IDs auf einen lokalisierten Hinweis zurückführen.
- [x] `src/components/FlagIcons.tsx` mit lokalen Inline-SVGs erstellen; keine externen Bild-URLs oder Netzabhängigkeiten.
- [x] Sprachen per ausgeschriebenem Namen und Sprachcode auswählbar machen (Flaggen nur ergänzend, nicht als einziges Kennzeichen).

## Phase 3: Kern-Screens (Flow)

- [x] **Screen 1 – Crew-Sprache:** `Deutsch` oder `English` auswählen; unmittelbar zu Screen 2 wechseln.
- [x] **Screen 2 – Patientensprache:** `en`, `de`, `ja` aktiv anbieten; weitere Sprachen als klar deaktivierte Platzhalter anzeigen.
- [x] **Screen 3 – Erfassung:** Tabs für SKMEL-Fragebogen und Vitalwerte anbieten; Eingaben beim Tab- und Sprachwechsel erhalten (ungespeicherte Messwerte bis zum Neuladen im Arbeitsspeicher).
- [x] SKMEL-Fragebogen in Patientensprache mit Mehrfachauswahl umsetzen; Antworten eindeutig und sprachunabhängig speichern.
- [x] Vitalwerte `BP`, `HR`, `BZ`, `SpO₂`, `T` und Notiz mit Zeitstempel erfassen; Einheiten und Plausibilitäts-/Eingabeprüfung festlegen, Verlauf lokal speichern.
- [x] Mobile-First-Bedienflächen, Tastaturnavigation, Screenreader-Labels und Kontraste im Code berücksichtigen; Gerätetests bleiben in Phase 5 offen.

## Phase 4: Crew-Übersetzung & Export

- [x] Fixierten roten Floating-Button unten rechts mit Live-Zähler (Antworten + gespeicherte Messungen) einbauen.
- [x] Kompaktes Crew-Modal mit `Label: Wert`-Liste in gewählter Crew-Sprache anzeigen; nur ausgefüllte Kategorien aufnehmen.
- [x] Vitalwerte-Verlauf im Crew-Modus anzeigen sowie Einträge hinzufügen, inline bearbeiten und löschen; Änderungen unmittelbar lokal sichern.
- [x] Zusammenfassung als Text in die Zwischenablage kopieren; manuellen Kopier-Fallback anbieten.
- [x] PNG der Zusammenfassung über HTML5-`<canvas>` als High-DPI-Grafik erzeugen; Zeilen umbrechen und übergroße Canvas-Allokationen abfangen.
- [x] PNG über `navigator.share` teilen, sofern Dateifreigabe unterstützt wird (z. B. AirDrop auf geeigneten Geräten); sonst Download-Fallback anbieten (Gerätetests folgen in Phase 5).
- [x] Eigenen Reset-Bestätigungsdialog implementieren, der klar auf das Löschen aller lokalen Patientendaten und des Verlaufs hinweist.

## Phase 5: Test & App-Store-Release

- [x] Ein einzelnes PWA-Manifest, mobile Meta-Tags und eine Capacitor-Konfigurationsvorlage (`webDir: 'dist'`) ergänzen; Produktions-Build einschließlich precachtem Manifest prüfen.
- [ ] Kern-Flow, Übersetzungen, Mehrfachauswahl, Persistenz, Editieren/Löschen und Reset automatisiert sowie manuell testen.
- [ ] Offline-/Flugmodus-Test auf echten Smartphones durchführen: Erstaufruf online, erneuter Start offline, Neustart und Datenwiederherstellung.
- [ ] Teilen/Download, Canvas-PNG und Berechtigungen auf unterstützten Browsern und Geräten testen.
- [x] `@capacitor/core` und `@capacitor/cli` installieren; `capacitor.config.ts` für einen späteren Export vorbereiten und TypeScript-/Vite-Build prüfen.
- [ ] iOS- und Android-Projekte/Builds erstellen und Offline-Verhalten in beiden Apps prüfen (noch keine nativen Ordner angelegt).
- [x] Lokale Speicherung, Export-Risiken und medizinischen Disclaimer in der README dokumentieren.
- [ ] Datenschutz und medizinische Inhalte fachlich/rechtlich prüfen; App-Store-Anforderungen und Release-Checkliste vor Veröffentlichung abschließen.

## Phase 6: Praxisfunktionen für den Flugbetrieb

- [x] Crew-Übersetzung über Header und fixierten Button auf allen Screens/Tabs erreichbar machen; Live-Zähler für Antworten, Messungen, Schmerz, Sofort-Check und Kopfdaten.
- [x] Fragen/Antworten auf Screen 3 vorübergehend in Crew-Sprache anzeigen, ohne die Patientensprache zu ändern.
- [x] Offline-App-Shell einschließlich lokal gebündelter Übersetzungen, SVGs und Icons per Service Worker precachen (echte Flugmodus-Tests bleiben in Phase 5 offen).
- [x] Schmerzskala 0–10 und anklickbares Körper-Schema mit mehreren Regionen speichern und in Text/PNG übernehmen.
- [x] Sofort-Check mit zeitgestempelten Ja/Nein/Unklar-Antworten speichern und in Crew-Sprache übergeben.
- [x] Flugnummer, Sitzplatz, ungefähres Alter und Geschlecht optional lokal erfassen und in Text/PNG übernehmen.
- [x] Dunkelmodus umschaltbar und lokal gespeichert einrichten.
- [x] Auffällige Vitalwerte nach den vorgesehenen Schwellen im Verlauf, Crew-Modal und PNG farblich kennzeichnen; mmol/L bei BZ für die Prüfung umrechnen.
- [x] Spanisch (`es`) als vierte Patientensprache mit Texten für alle Screens aktivieren.
- [ ] Fachliche Bewertung der Warnschwellen, Übersetzungen und Warn-Darstellung auf echten Geräten abschließen (vor operativem Einsatz).

## Phase 7: Weitere Patientensprachen

- [x] PL, CS, SK, HU, RO, UK, HR, SR (lateinische Schrift), BS und SL als Patientensprachen aktivieren; Crew-Sprachen DE/EN beibehalten.
- [x] Türkisch (`tr`) als weitere Patientensprache mit SKMEL, Schmerzskala, Sofort-Check und Bedienhinweisen aktivieren; vorhandenes Inline-SVG verwenden.
- [x] Griechisch (`el`) als weitere Patientensprache mit SKMEL, Schmerzskala, Sofort-Check und Bedienhinweisen aktivieren.
- [x] Alle sechs SKMEL-Kategorien und Antwortoptionen, Schmerzskala, Körperregionen, Sofort-Check und patientenseitige Bedien-/Resettexte in den neuen Sprachen bereitstellen.
- [x] Lokale Inline-SVG-Sprachkacheln ergänzen und gespeicherte Sprachcodes ohne Datenverlust laden.
- [x] Vollständigkeit der Kategorien und Antwortanzahl beim TypeScript-Build bzw. Laden der Sprachdatei prüfen.
- [ ] Medizinische Übersetzungen vor dem operativen Einsatz von qualifizierten Muttersprachler:innen fachlich prüfen und auf echten Geräten testen.
