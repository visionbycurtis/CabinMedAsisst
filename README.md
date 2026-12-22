# CabinMed Assist

**Mobile-First-Kommunikationshilfe für Flugbegleiter:innen bei medizinischen Notfällen an Bord.** Die Web-App unterstützt die strukturierte Verständigung mit Patient:innen und die Dokumentation von Angaben und Vitalwerten – auch ohne Internetverbindung nach dem ersten Laden.

## Funktionen

- **Offline-First:** Nutzung ohne Netz; Eingaben und Verlauf bleiben lokal auf dem Gerät.
- **Mehrsprachiger SKMEL-Fragebogen:** DE, EN, JA, ES sowie PL, CS, SK, HU, RO, UK, HR, SR (lateinisch), BS, SL, TR und EL für Patient:innen; Crew-Ansicht weiterhin auf Deutsch oder Englisch.
- **Vitalwerte-Verlauf:** Blutdruck (BP), Herzfrequenz (HR), Blutzucker (BZ), Sauerstoffsättigung (SpO₂), Temperatur (T) und Notizen mit Zeitstempeln erfassen und verwalten.
- **Crew-Übersetzung auf einen Blick:** ausgefüllte Antworten und Messwerte kompakt anzeigen.
- **Weitergabe:** Text kopieren, PNG exportieren und – sofern vom Gerät unterstützt – über die systemeigene Teilen-Funktion (z. B. AirDrop) teilen; andernfalls Datei herunterladen.
- **Sofort-Check & Schmerz:** zeitgestempelte Ja/Nein/Unklar-Antworten, Schmerzskala und anklickbares Körper-Schema.
- **Kabinenbetrieb:** Crew-Ansicht von jedem Screen aus, optionale Flug-/Patientendaten, Dunkelmodus und Hinweise auf auffällige Vitalwerte.

## Tech-Stack

React · TypeScript · Vite · Tailwind CSS · Lucide Icons (`lucide-react`) · Capacitor (Konfiguration vorbereitet; iOS/Android-Export geplant)

## Projektstatus

**Web-App implementiert, Release noch offen:** Fragebogen, Vitalwerte, Schmerz und Sofort-Check werden lokal gespeichert und in der Crew-Sprache zusammengefasst. PWA-Manifest und Capacitor-Vorlage sind eingerichtet. Automatisierte End-to-End-Tests, Flugmodus-Tests auf echten Smartphones, native Builds sowie fachliche/rechtliche App-Store-Prüfungen stehen noch aus; siehe [PLAN.md](PLAN.md).

## Lokal starten

```bash
npm ci
npm run dev
npm run build
npm run preview
```

`npm run dev` startet den Entwicklungsserver. Für einen Offline-Test `npm run build` und `npm run preview` ausführen, die Seite einmal online öffnen und erst dann die Verbindung trennen: Der Service Worker wird nur im Produktions-Build aktiviert. Auf echten Smartphones ist ein HTTPS-Host erforderlich (außer `localhost`); `npm run preview` auf einem anderen Gerät im WLAN ist ohne HTTPS kein gültiger PWA-/Offline-Test. Patientendaten werden lokal im Browser gespeichert; das Leeren der Browserdaten entfernt sie ebenfalls.

## Späterer iOS-/Android-Export

`@capacitor/core` und `@capacitor/cli` sind installiert; `capacitor.config.ts` verweist auf `dist`. **Native Plattformen sind noch nicht angelegt und nicht getestet.** Nach Einrichtung von Xcode (macOS) bzw. Android Studio und den notwendigen Geräte-/Datenschutzprüfungen:

```bash
npm install @capacitor/ios @capacitor/android
npm run build
npx cap add ios
npx cap add android
npx cap sync
```

Danach können die Projekte mit `npx cap open ios` bzw. `npx cap open android` in der jeweiligen Entwicklungsumgebung geöffnet werden. Vor jedem nativen Test die Web-App erneut bauen und synchronisieren.

## Datenschutz & medizinischer Hinweis

Patientenangaben werden lokal gespeichert; bei gemeinsam genutzten Geräten müssen sie nach der Übergabe bewusst gelöscht werden. Exportierte Bilder und geteilte Dateien liegen außerhalb der App und müssen gesondert geschützt werden. **CabinMed Assist dient ausschließlich der Kommunikation und Dokumentation. Die App ersetzt weder eine ärztliche Diagnose noch eine medizinische Behandlung oder bestehende Notfallverfahren.**

Warnfarben bei Vitalwerten sind **keine Diagnose oder medizinische Handlungsanweisung**; die Grenzwerte und Übersetzungen müssen vor operativem Einsatz fachlich geprüft werden.

Die neu hinzugefügten Patientensprachen enthalten Fragebogen, Schmerzskala, Sofort-Check und zugehörige Bedienhinweise. Reine Crew-Bereiche bleiben DE/EN. **Medizinische Formulierungen müssen vor einem Einsatz mit Patient:innen von qualifizierten Muttersprachler:innen fachlich geprüft werden.**
