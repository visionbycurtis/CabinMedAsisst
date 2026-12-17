# CabinMed Assist

**Mobile-First-Kommunikationshilfe für Flugbegleiter:innen bei medizinischen Notfällen an Bord.** Die geplante Web-App unterstützt die strukturierte Verständigung mit Patient:innen und die Dokumentation von Angaben und Vitalwerten – auch ohne Internetverbindung.

## Geplante Funktionen

- **Offline-First:** Nutzung ohne Netz; Eingaben und Verlauf bleiben lokal auf dem Gerät.
- **Mehrsprachiger SKMEL-Fragebogen:** Deutsch, Englisch und Japanisch (DE / EN / JA) für Patient:innen; Crew-Ansicht auf Deutsch oder Englisch.
- **Vitalwerte-Verlauf:** Blutdruck (BP), Herzfrequenz (HR), Blutzucker (BZ), Sauerstoffsättigung (SpO₂), Temperatur (T) und Notizen mit Zeitstempeln erfassen und verwalten.
- **Crew-Übersetzung auf einen Blick:** ausgefüllte Antworten und Messwerte kompakt anzeigen.
- **Weitergabe:** Text kopieren, PNG exportieren und – sofern vom Gerät unterstützt – über die systemeigene Teilen-Funktion (z. B. AirDrop) teilen; andernfalls Datei herunterladen.

## Tech-Stack

React · TypeScript · Vite · Tailwind CSS · Lucide Icons (`lucide-react`) · Capacitor (iOS/Android-Export geplant)

## Projektstatus

**Phase 2 – Sprachgrundlage:** Vite/React, Mobile-First-Einstieg, lokale Zustandsablage und eine Offline-App-Shell sind eingerichtet. Crew- und Patientensprache sind auswählbar; die Übersetzungen für den Fragebogen liegen vor. Medizinische Eingaben, Crew-Übersicht und Export folgen in späteren Phasen; der Flugmodus-Test auf echten Geräten steht noch aus. Die Umsetzungsschritte stehen in [PLAN.md](PLAN.md).

## Lokal starten

```bash
npm install
npm run dev
npm run build
```

`npm run dev` startet den Entwicklungsserver. Für einen Offline-Test zunächst `npm run build` und `npm run preview` ausführen, die Seite einmal online öffnen und erst dann die Verbindung trennen: Der Service Worker wird nur im Produktions-Build aktiviert. Patientendaten werden lokal im Browser gespeichert; das Leeren der Browserdaten entfernt sie ebenfalls.

## Datenschutz & medizinischer Hinweis

Patientenangaben sollen lokal gespeichert werden; bei gemeinsam genutzten Geräten müssen sie nach der Übergabe bewusst gelöscht werden. **CabinMed Assist dient ausschließlich der Kommunikation und Dokumentation. Die App ersetzt weder eine ärztliche Diagnose noch eine medizinische Behandlung oder bestehende Notfallverfahren.**
