import type { BodyRegion, CrewLang, PatientLang, QuickCheckId, SkmelCategory } from '../types/medical'
import { additionalPatientTranslations, type AdditionalPatientLang, type PatientContent } from './patientTranslations'

// Stabile Antwort-IDs: Gespeicherte Auswahlen enthalten niemals übersetzte Texte.
// Bei zeitlich exklusiven Antworten (z. B. letzte Mahlzeit) muss die UI in Phase 3
// widersprüchliche Mehrfachauswahlen vermeiden.
export const SKMEL_OPTION_IDS = {
  s: ['chestPain', 'breathing', 'dizziness', 'fainting', 'nausea', 'vomiting', 'headache', 'abdominalPain', 'fever', 'bleeding', 'weakness'],
  k: ['heart', 'lungs', 'diabetes', 'seizures', 'infection', 'surgery', 'other'],
  a: ['medication', 'food', 'insect', 'latex', 'other', 'unsure'],
  m: ['regular', 'today', 'new', 'painRelief', 'insulin', 'bloodThinner', 'inhaler', 'unsure'],
  e: ['fall', 'injury', 'sudden', 'duringFlight', 'beforeFlight', 'unconscious', 'seizure', 'other'],
  l: ['under2h', 'twoToSixHours', 'overSixHours', 'noMealToday', 'water', 'alcohol', 'unsure'],
} as const satisfies Record<SkmelCategory, readonly string[]>

export type SkmelOptionId<C extends SkmelCategory> = (typeof SKMEL_OPTION_IDS)[C][number]

type SkmelTranslations = {
  [C in SkmelCategory]: {
    label: string
    question: string
    options: Record<SkmelOptionId<C>, string>
  }
}

export const ADDITIONAL_LANGUAGE_NAMES = {
  pl: 'Polski', cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', ro: 'Română',
  uk: 'Українська', hr: 'Hrvatski', sr: 'Srpski (latinica)',
  bs: 'Bosanski', sl: 'Slovenščina', el: 'Ελληνικά',
} as const

export const LANGUAGE_CHOICES = [
  { code: 'de', name: 'Deutsch', available: true },
  { code: 'en', name: 'English', available: true },
  { code: 'ja', name: '日本語', available: true },
  { code: 'es', name: 'Español', available: true },
  { code: 'pl', name: 'Polski', available: true },
  { code: 'cs', name: 'Čeština', available: true },
  { code: 'sk', name: 'Slovenčina', available: true },
  { code: 'hu', name: 'Magyar', available: true },
  { code: 'ro', name: 'Română', available: true },
  { code: 'uk', name: 'Українська', available: true },
  { code: 'hr', name: 'Hrvatski', available: true },
  { code: 'sr', name: 'Srpski (latinica)', available: true },
  { code: 'bs', name: 'Bosanski', available: true },
  { code: 'sl', name: 'Slovenščina', available: true },
  { code: 'fr', name: 'Français', available: false },
  { code: 'tr', name: 'Türkçe', available: true },
  { code: 'el', name: 'Ελληνικά', available: true },
  { code: 'zh', name: '中文', available: false },
  { code: 'ar', name: 'العربية', available: false },
] as const

export type LanguageCode = (typeof LANGUAGE_CHOICES)[number]['code']

export interface Translation {
  ui: {
    appSubtitle: string
    navigation: string
    crewStep: string
    patientStep: string
    intakeStep: string
    phaseLabel: string
    placeholder: string
    disclaimer: string
    storageFull: string
    storageUnavailable: string
    resetFailed: string
    back: string
    continue: string
    availableSoon: string
    unknownAnswer: string
  }
  crewLanguage: {
    title: string
    prompt: string
    options: Record<CrewLang, string>
  }
  patientLanguage: {
    title: string
    prompt: string
    options: Record<LanguageCode, string>
  }
  intake: {
    title: string
    skmelTab: string
    vitalsTab: string
    painTab: string
    quickTab: string
    selectMultiple: string
    addEntry: string
    history: string
    emptyHistory: string
  }
  skmel: SkmelTranslations
  vitals: {
    bp: string
    systolic: string
    diastolic: string
    hr: string
    bz: string
    spo2: string
    temperature: string
    note: string
    timestamp: string
    units: { bp: string; hr: string; spo2: string; temperature: string }
    glucoseUnitPending: string
    glucoseUnit: string
    saveMeasurement: string
    invalidInput: string
    incompleteBp: string
    emptyMeasurement: string
    deleteMeasurement: string
    deleteConfirm: string
    quickValues: string
  }
  pain: {
    title: string
    prompt: string
    scaleLabel: string
    noPain: string
    worstPain: string
    bodyTitle: string
    front: string
    back: string
    selectedRegions: string
    noneSelected: string
    regions: Record<BodyRegion, string>
  }
  quickCheck: {
    title: string
    prompt: string
    answeredAt: string
    yes: string
    no: string
    unclear: string
    questions: Record<QuickCheckId, string>
  }
  flight: {
    title: string
    optional: string
    flightNumber: string
    seat: string
    age: string
    sex: string
    sexOptions: { m: string; f: string; d: string }
  }
  header: {
    crewView: string
    crewViewAria: string
    showCrewLang: string
    showPatientLang: string
  }
  darkMode: {
    toggleLight: string
    toggleDark: string
  }
  vitalWarnings: {
    spo2Low: string
    spo2Critical: string
    hr: string
    sys: string
    bz: string
    temperature: string
  }
  crewModal: {
    open: string
    title: string
    empty: string
    answers: string
    vitalHistory: string
    add: string
    edit: string
    delete: string
    close: string
    saveChanges: string
    editMeasurement: string
  }
  export: {
    copyText: string
    copied: string
    copyFailed: string
    savePng: string
    share: string
    download: string
    shareUnavailable: string
    exportFailed: string
    shareCancelled: string
    copyManually: string
  }
  reset: {
    button: string
    title: string
    message: string
    confirm: string
    cancel: string
  }
}

const coreTranslations = {
  de: {
    ui: {
      appSubtitle: 'Kommunikationshilfe an Bord',
      navigation: 'Projekt-Navigation',
      crewStep: 'Crew',
      patientStep: 'Patient:in',
      intakeStep: 'Erfassung',
      phaseLabel: 'Phase 2 · Sprachgrundlage',
      placeholder: 'Die Navigation und lokale Datenspeicherung sind vorbereitet. Sprachauswahl und medizinische Eingaben folgen in den nächsten Phasen.',
      disclaimer: 'Nur Kommunikations- und Dokumentationshilfe – kein Ersatz für ärztliche Diagnose oder Notfallverfahren.',
      storageFull: 'Gerätespeicher voll: Änderungen sind nur bis zum Schließen der App verfügbar.',
      storageUnavailable: 'Lokales Speichern nicht verfügbar: Änderungen sind nur bis zum Schließen der App verfügbar.',
      resetFailed: 'Löschen ist nicht möglich. Bitte den lokalen Gerätespeicher prüfen.',
      back: 'Zurück',
      continue: 'Weiter',
      availableSoon: 'Bald verfügbar',
      unknownAnswer: 'Antwort nicht verfügbar',
    },
    crewLanguage: {
      title: 'Crew-Sprache',
      prompt: 'In welcher Sprache soll die Crew die Angaben sehen?',
      options: { de: 'Deutsch', en: 'English' },
    },
    patientLanguage: {
      title: 'Patientensprache',
      prompt: 'Welche Sprache spricht die betroffene Person?',
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', ...ADDITIONAL_LANGUAGE_NAMES, fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: 'Angaben erfassen',
      skmelTab: 'Fragebogen',
      vitalsTab: 'Vitalwerte',
      painTab: 'Schmerz',
      quickTab: 'Sofort-Check',
      selectMultiple: 'Mehrere Antworten möglich',
      addEntry: 'Messung hinzufügen',
      history: 'Verlauf',
      emptyHistory: 'Noch keine Messungen erfasst.',
    },
    skmel: {
      s: {
        label: 'S · Symptome',
        question: 'Welche Beschwerden haben Sie gerade?',
        options: {
          chestPain: 'Brustschmerzen', breathing: 'Atemnot', dizziness: 'Schwindel',
          fainting: 'Ohnmacht', nausea: 'Übelkeit', vomiting: 'Erbrechen',
          headache: 'Kopfschmerzen', abdominalPain: 'Bauchschmerzen',
          fever: 'Fieber', bleeding: 'Blutung', weakness: 'Schwäche',
        },
      },
      k: {
        label: 'K · Krankheiten (letzte 6 Wochen)',
        question: 'Gab es in den letzten 6 Wochen Erkrankungen oder eine Operation?',
        options: {
          heart: 'Herzerkrankung', lungs: 'Lungenerkrankung', diabetes: 'Diabetes',
          seizures: 'Krampfanfälle / Epilepsie', infection: 'Infekt / Fieber',
          surgery: 'Operation', other: 'Andere Erkrankung',
        },
      },
      a: {
        label: 'A · Allergien',
        question: 'Haben Sie Allergien? Wenn ja, gegen was?',
        options: {
          medication: 'Medikamente', food: 'Lebensmittel', insect: 'Insektenstiche',
          latex: 'Latex', other: 'Andere Allergie', unsure: 'Nicht bekannt',
        },
      },
      m: {
        label: 'M · Medikamente',
        question: 'Welche Medikamente nehmen Sie ein oder haben Sie heute eingenommen?',
        options: {
          regular: 'Regelmäßige Medikamente', today: 'Heute Medikamente eingenommen',
          new: 'Neues Medikament', painRelief: 'Schmerzmittel', insulin: 'Insulin',
          bloodThinner: 'Blutverdünner', inhaler: 'Asthmaspray / Inhalator',
          unsure: 'Nicht bekannt',
        },
      },
      e: {
        label: 'E · Ereignis',
        question: 'Was ist passiert?',
        options: {
          fall: 'Gestürzt', injury: 'Verletzt', sudden: 'Plötzlich begonnen',
          duringFlight: 'Während des Flugs begonnen', beforeFlight: 'Vor dem Flug begonnen',
          unconscious: 'Bewusstlos gewesen', seizure: 'Krampfanfall', other: 'Etwas anderes',
        },
      },
      l: {
        label: 'L · Letzte Mahlzeit / Getränke / Alkohol',
        question: 'Wann haben Sie zuletzt gegessen oder getrunken? War Alkohol dabei?',
        options: {
          under2h: 'Letzte Mahlzeit vor weniger als 2 Stunden',
          twoToSixHours: 'Letzte Mahlzeit vor 2–6 Stunden',
          overSixHours: 'Letzte Mahlzeit vor mehr als 6 Stunden',
          noMealToday: 'Heute noch nichts gegessen', water: 'Wasser getrunken',
          alcohol: 'Alkohol getrunken', unsure: 'Nicht bekannt',
        },
      },
    },
    vitals: {
      bp: 'Blutdruck (BP)', systolic: 'SYS', diastolic: 'DIA',
      hr: 'Herzfrequenz (HR)', bz: 'Blutzucker (BZ)',
      spo2: 'Sauerstoffsättigung (SpO₂)', temperature: 'Temperatur (T)',
      note: 'Notiz', timestamp: 'Zeitpunkt',
      units: { bp: 'mmHg', hr: 'Schläge/min', spo2: '%', temperature: '°C' },
      glucoseUnitPending: 'Blutzucker-Einheit vor der Eingabe auswählen',
      glucoseUnit: 'Blutzucker-Einheit',
      saveMeasurement: 'Messung speichern',
      invalidInput: 'Bitte Messwerte innerhalb der angegebenen Bereiche eingeben.',
      incompleteBp: 'Für den Blutdruck bitte SYS und DIA gemeinsam eingeben.',
      emptyMeasurement: 'Bitte mindestens einen Messwert oder eine Notiz eingeben.',
      deleteMeasurement: 'Messung löschen',
      deleteConfirm: 'Diese Messung wirklich löschen?',
      quickValues: 'Schnellwerte',
    },
    pain: {
      title: 'Schmerz',
      prompt: 'Wie stark sind Ihre Schmerzen gerade (0–10)?',
      scaleLabel: 'Schmerzskala',
      noPain: 'Kein Schmerz',
      worstPain: 'Stärkster vorstellbarer Schmerz',
      bodyTitle: 'Wo tut es weh?',
      front: 'Vorderseite',
      back: 'Rückseite',
      selectedRegions: 'Markierte Stellen',
      noneSelected: 'Keine Stellen markiert',
      regions: {
        head: 'Kopf', chest: 'Brust', abdomen: 'Bauch', back: 'Rücken',
        leftArm: 'Linker Arm', rightArm: 'Rechter Arm',
        leftLeg: 'Linkes Bein', rightLeg: 'Rechtes Bein',
      },
    },
    quickCheck: {
      title: 'Sofort-Check',
      prompt: 'Zeitkritische Fragen – tippen Sie auf eine Antwort',
      answeredAt: 'Beantwortet',
      yes: 'Ja',
      no: 'Nein',
      unclear: 'Unklar',
      questions: {
        freeBreathing: 'Können Sie frei atmen?',
        chestPressure: 'Haben Sie Brustschmerzen oder Druck auf der Brust?',
        aloneOnBoard: 'Sind Sie allein an Bord?',
        needDoctor: 'Brauchen Sie einen Arzt an Bord?',
        betterOrWorse: 'Wird es gerade schlechter?',
      },
    },
    flight: {
      title: 'Flug- & Patientendaten',
      optional: 'Optional – erscheint in der Crew-Übersicht und im PNG-Export',
      flightNumber: 'Flugnummer',
      seat: 'Sitzplatz',
      age: 'Alter (ca.)',
      sex: 'Geschlecht',
      sexOptions: { m: 'Männlich', f: 'Weiblich', d: 'Divers' },
    },
    header: {
      crewView: 'Crew-Ansicht / Übersetzen',
      crewViewAria: 'Crew-Ansicht öffnen',
      showCrewLang: 'In Crew-Sprache anzeigen',
      showPatientLang: 'In Patientensprache anzeigen',
    },
    darkMode: {
      toggleLight: 'Dunkelmodus aktivieren',
      toggleDark: 'Hellmodus aktivieren',
    },
    vitalWarnings: {
      spo2Low: 'SpO₂ unter 94 %',
      spo2Critical: 'SpO₂ unter 90 % – kritisch!',
      hr: 'Puls außerhalb von 50–110 /min',
      sys: 'Blutdruck außerhalb von 90–160 mmHg',
      bz: 'Blutzucker außerhalb von 70–200 mg/dL',
      temperature: 'Temperatur außerhalb von 35,5–38,5 °C',
    },
    crewModal: {
      open: 'Crew-Übersicht öffnen', title: 'Übersicht für die Crew',
      empty: 'Noch keine Angaben erfasst.', answers: 'Antworten',
      vitalHistory: 'Vitalwerte-Verlauf', add: '+ Messung',
      edit: 'Bearbeiten', delete: 'Löschen', close: 'Schließen',
      saveChanges: 'Änderungen speichern', editMeasurement: 'Messung bearbeiten',
    },
    export: {
      copyText: 'Text kopieren', copied: 'Text kopiert',
      copyFailed: 'Kopieren nicht möglich', savePng: 'Als Bild speichern (PNG)',
      share: 'Teilen / AirDrop', download: 'Datei herunterladen',
      shareUnavailable: 'Teilen nicht verfügbar – Datei herunterladen',
      exportFailed: 'Export nicht möglich', shareCancelled: 'Teilen abgebrochen',
      copyManually: 'Text zum manuellen Kopieren:',
    },
    reset: {
      button: 'Lokale Daten löschen', title: 'Alle Angaben löschen?',
      message: 'Alle lokal gespeicherten Angaben und Vitalwerte werden unwiderruflich gelöscht.',
      confirm: 'Alles löschen', cancel: 'Abbrechen',
    },
  },
  en: {
    ui: {
      appSubtitle: 'Communication aid on board',
      navigation: 'App navigation',
      crewStep: 'Crew',
      patientStep: 'Patient',
      intakeStep: 'Assessment',
      phaseLabel: 'Phase 2 · Language foundation',
      placeholder: 'Navigation and local storage are ready. Language selection and medical input follow in later phases.',
      disclaimer: 'Communication and documentation aid only – not a substitute for medical diagnosis or emergency procedures.',
      storageFull: 'Device storage is full: changes will only remain until you close the app.',
      storageUnavailable: 'Local storage is unavailable: changes will only remain until you close the app.',
      resetFailed: 'Unable to delete data. Please check local device storage.',
      back: 'Back',
      continue: 'Continue',
      availableSoon: 'Coming soon',
      unknownAnswer: 'Answer unavailable',
    },
    crewLanguage: {
      title: 'Crew language',
      prompt: 'Which language should the crew use to view the information?',
      options: { de: 'Deutsch', en: 'English' },
    },
    patientLanguage: {
      title: 'Patient language',
      prompt: 'Which language does the patient speak?',
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', ...ADDITIONAL_LANGUAGE_NAMES, fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: 'Record information',
      skmelTab: 'Questionnaire',
      vitalsTab: 'Vital signs',
      painTab: 'Pain',
      quickTab: 'Quick check',
      selectMultiple: 'Select all that apply',
      addEntry: 'Add measurement',
      history: 'History',
      emptyHistory: 'No measurements recorded yet.',
    },
    skmel: {
      s: {
        label: 'S · Symptoms',
        question: 'What symptoms do you have right now?',
        options: {
          chestPain: 'Chest pain', breathing: 'Difficulty breathing', dizziness: 'Dizziness',
          fainting: 'Fainting', nausea: 'Nausea', vomiting: 'Vomiting',
          headache: 'Headache', abdominalPain: 'Abdominal pain',
          fever: 'Fever', bleeding: 'Bleeding', weakness: 'Weakness',
        },
      },
      k: {
        label: 'K · Illnesses (past 6 weeks)',
        question: 'Have you been ill or had surgery in the past 6 weeks?',
        options: {
          heart: 'Heart condition', lungs: 'Lung condition', diabetes: 'Diabetes',
          seizures: 'Seizures / epilepsy', infection: 'Infection / fever',
          surgery: 'Surgery', other: 'Other condition',
        },
      },
      a: {
        label: 'A · Allergies',
        question: 'Do you have any allergies? If so, to what?',
        options: {
          medication: 'Medication', food: 'Food', insect: 'Insect stings',
          latex: 'Latex', other: 'Other allergy', unsure: 'Not known',
        },
      },
      m: {
        label: 'M · Medication',
        question: 'What medication do you take or have you taken today?',
        options: {
          regular: 'Regular medication', today: 'Medication taken today',
          new: 'New medication', painRelief: 'Pain relief', insulin: 'Insulin',
          bloodThinner: 'Blood thinners', inhaler: 'Asthma inhaler',
          unsure: 'Not known',
        },
      },
      e: {
        label: 'E · Event',
        question: 'What happened?',
        options: {
          fall: 'Fall', injury: 'Injury', sudden: 'Started suddenly',
          duringFlight: 'Started during the flight', beforeFlight: 'Started before the flight',
          unconscious: 'Lost consciousness', seizure: 'Seizure', other: 'Something else',
        },
      },
      l: {
        label: 'L · Last meal / drinks / alcohol',
        question: 'When did you last eat or drink? Did you have alcohol?',
        options: {
          under2h: 'Last meal less than 2 hours ago',
          twoToSixHours: 'Last meal 2–6 hours ago',
          overSixHours: 'Last meal more than 6 hours ago',
          noMealToday: 'No food today', water: 'Drank water',
          alcohol: 'Drank alcohol', unsure: 'Not known',
        },
      },
    },
    vitals: {
      bp: 'Blood pressure (BP)', systolic: 'SYS', diastolic: 'DIA',
      hr: 'Heart rate (HR)', bz: 'Blood glucose (BZ)',
      spo2: 'Oxygen saturation (SpO₂)', temperature: 'Temperature (T)',
      note: 'Note', timestamp: 'Time',
      units: { bp: 'mmHg', hr: 'beats/min', spo2: '%', temperature: '°C' },
      glucoseUnitPending: 'Choose a blood glucose unit before entering a value',
      glucoseUnit: 'Blood glucose unit',
      saveMeasurement: 'Save measurement',
      invalidInput: 'Enter values within the indicated ranges.',
      incompleteBp: 'Enter both SYS and DIA for blood pressure.',
      emptyMeasurement: 'Enter at least one measurement or a note.',
      deleteMeasurement: 'Delete measurement',
      deleteConfirm: 'Delete this measurement?',
      quickValues: 'Quick values',
    },
    pain: {
      title: 'Pain',
      prompt: 'How much pain do you have right now (0–10)?',
      scaleLabel: 'Pain scale',
      noPain: 'No pain',
      worstPain: 'Worst pain imaginable',
      bodyTitle: 'Where does it hurt?',
      front: 'Front',
      back: 'Back',
      selectedRegions: 'Marked areas',
      noneSelected: 'No areas marked',
      regions: {
        head: 'Head', chest: 'Chest', abdomen: 'Abdomen', back: 'Back',
        leftArm: 'Left arm', rightArm: 'Right arm',
        leftLeg: 'Left leg', rightLeg: 'Right leg',
      },
    },
    quickCheck: {
      title: 'Quick check',
      prompt: 'Time-critical questions – tap an answer',
      answeredAt: 'Answered',
      yes: 'Yes',
      no: 'No',
      unclear: 'Unclear',
      questions: {
        freeBreathing: 'Can you breathe normally?',
        chestPressure: 'Do you have chest pain or pressure?',
        aloneOnBoard: 'Are you travelling alone on board?',
        needDoctor: 'Do you need a doctor on board?',
        betterOrWorse: 'Is it getting worse right now?',
      },
    },
    flight: {
      title: 'Flight & patient details',
      optional: 'Optional – shown in the crew summary and PNG export',
      flightNumber: 'Flight number',
      seat: 'Seat',
      age: 'Age (approx.)',
      sex: 'Sex',
      sexOptions: { m: 'Male', f: 'Female', d: 'Diverse' },
    },
    header: {
      crewView: 'Crew view / Translate',
      crewViewAria: 'Open crew view',
      showCrewLang: 'Show in crew language',
      showPatientLang: 'Show in patient language',
    },
    darkMode: {
      toggleLight: 'Enable dark mode',
      toggleDark: 'Enable light mode',
    },
    vitalWarnings: {
      spo2Low: 'SpO₂ below 94 %',
      spo2Critical: 'SpO₂ below 90 % – critical',
      hr: 'Pulse outside 50–110 /min',
      sys: 'Blood pressure outside 90–160 mmHg',
      bz: 'Glucose outside 70–200 mg/dL',
      temperature: 'Temperature outside 35.5–38.5 °C',
    },
    crewModal: {
      open: 'Open crew summary', title: 'Crew summary',
      empty: 'No information recorded yet.', answers: 'Answers',
      vitalHistory: 'Vital signs history', add: '+ Measurement',
      edit: 'Edit', delete: 'Delete', close: 'Close',
      saveChanges: 'Save changes', editMeasurement: 'Edit measurement',
    },
    export: {
      copyText: 'Copy text', copied: 'Text copied',
      copyFailed: 'Unable to copy', savePng: 'Save image (PNG)',
      share: 'Share / AirDrop', download: 'Download file',
      shareUnavailable: 'Sharing unavailable – download the file instead',
      exportFailed: 'Unable to export', shareCancelled: 'Sharing cancelled',
      copyManually: 'Select and copy the text:',
    },
    reset: {
      button: 'Delete local data', title: 'Delete all information?',
      message: 'All locally stored answers and vital signs will be permanently deleted.',
      confirm: 'Delete everything', cancel: 'Cancel',
    },
  },
  ja: {
    ui: {
      appSubtitle: '機内での意思疎通をサポート',
      navigation: '画面の移動',
      crewStep: '乗務員',
      patientStep: '患者',
      intakeStep: '情報入力',
      phaseLabel: 'フェーズ2 · 多言語対応の準備',
      placeholder: '画面の移動と端末内の保存に対応しています。言語選択と医療情報の入力は今後追加します。',
      disclaimer: 'このアプリは意思疎通と記録の補助です。医師の診断や緊急時の対応に代わるものではありません。',
      storageFull: '端末の保存容量が不足しています。変更はアプリを閉じると失われます。',
      storageUnavailable: '端末内に保存できません。変更はアプリを閉じると失われます。',
      resetFailed: 'データを削除できません。端末の保存領域を確認してください。',
      back: '戻る',
      continue: '次へ',
      availableSoon: '近日対応予定',
      unknownAnswer: '回答を表示できません',
    },
    crewLanguage: {
      title: '乗務員の言語',
      prompt: '乗務員が情報を確認する言語を選んでください。',
      options: { de: 'Deutsch', en: 'English' },
    },
    patientLanguage: {
      title: '患者の言語',
      prompt: '患者の言語を選んでください。',
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', ...ADDITIONAL_LANGUAGE_NAMES, fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: '情報を記録',
      skmelTab: '質問票',
      vitalsTab: 'バイタルサイン',
      painTab: '痛み',
      quickTab: 'クイックチェック',
      selectMultiple: '複数選択できます',
      addEntry: '測定値を追加',
      history: '記録履歴',
      emptyHistory: '測定値はまだありません。',
    },
    skmel: {
      s: {
        label: 'S · 症状',
        question: '今、どのような症状がありますか？',
        options: {
          chestPain: '胸の痛み', breathing: '息苦しさ', dizziness: 'めまい',
          fainting: '気を失った', nausea: '吐き気', vomiting: '嘔吐',
          headache: '頭痛', abdominalPain: '腹痛',
          fever: '発熱', bleeding: '出血', weakness: '体に力が入らない',
        },
      },
      k: {
        label: 'K · 過去6週間の病気',
        question: '過去6週間に病気にかかったり、手術を受けたりしましたか？',
        options: {
          heart: '心臓の病気', lungs: '肺の病気', diabetes: '糖尿病',
          seizures: 'けいれん・てんかん', infection: '感染症・発熱',
          surgery: '手術', other: 'その他の病気',
        },
      },
      a: {
        label: 'A · アレルギー',
        question: 'アレルギーはありますか？ 何に対するアレルギーですか？',
        options: {
          medication: '薬', food: '食べ物', insect: '虫刺され',
          latex: 'ラテックス', other: 'その他のアレルギー', unsure: 'わからない',
        },
      },
      m: {
        label: 'M · 薬',
        question: '普段飲んでいる薬や、今日飲んだ薬はありますか？',
        options: {
          regular: '普段飲んでいる薬', today: '今日飲んだ薬',
          new: '新しく飲み始めた薬', painRelief: '痛み止め', insulin: 'インスリン',
          bloodThinner: '血液を固まりにくくする薬', inhaler: 'ぜんそくの吸入薬',
          unsure: 'わからない',
        },
      },
      e: {
        label: 'E · 何が起きたか',
        question: '何が起きましたか？',
        options: {
          fall: '転倒した', injury: 'けがをした', sudden: '突然始まった',
          duringFlight: '飛行中に始まった', beforeFlight: '搭乗前から始まった',
          unconscious: '意識を失った', seizure: 'けいれんした', other: 'その他',
        },
      },
      l: {
        label: 'L · 最後の食事・飲み物・飲酒',
        question: '最後に食事や飲み物をとったのはいつですか？ お酒は飲みましたか？',
        options: {
          under2h: '最後の食事は2時間以内',
          twoToSixHours: '最後の食事は2～6時間前',
          overSixHours: '最後の食事は6時間以上前',
          noMealToday: '今日は食事をしていない', water: '水を飲んだ',
          alcohol: 'お酒を飲んだ', unsure: 'わからない',
        },
      },
    },
    vitals: {
      bp: '血圧 (BP)', systolic: '最高血圧 (SYS)', diastolic: '最低血圧 (DIA)',
      hr: '心拍数 (HR)', bz: '血糖値 (BZ)',
      spo2: '酸素飽和度 (SpO₂)', temperature: '体温 (T)',
      note: 'メモ', timestamp: '測定時刻',
      units: { bp: 'mmHg', hr: '回/分', spo2: '%', temperature: '°C' },
      glucoseUnitPending: '血糖値を入力する前に単位を選択してください',
      glucoseUnit: '血糖値の単位',
      saveMeasurement: '測定値を保存',
      invalidInput: '表示された範囲内の値を入力してください。',
      incompleteBp: '血圧は最高血圧と最低血圧の両方を入力してください。',
      emptyMeasurement: '測定値かメモを少なくとも1つ入力してください。',
      deleteMeasurement: '測定値を削除',
      deleteConfirm: 'この測定値を削除しますか？',
      quickValues: '入力候補',
    },
    pain: {
      title: '痛み',
      prompt: '今の痛みはどのくらいですか（0～10）？',
      scaleLabel: '痛みのスケール',
      noPain: '痛みなし',
      worstPain: '想像できる最大の痛み',
      bodyTitle: 'どこが痛みますか？',
      front: '前面',
      back: '背面',
      selectedRegions: '選択した部位',
      noneSelected: '部位が選択されていません',
      regions: {
        head: '頭', chest: '胸', abdomen: '腹部', back: '背中',
        leftArm: '左腕', rightArm: '右腕',
        leftLeg: '左脚', rightLeg: '右脚',
      },
    },
    quickCheck: {
      title: 'クイックチェック',
      prompt: '緊急の質問 – 回答をタップしてください',
      answeredAt: '回答済み',
      yes: 'はい',
      no: 'いいえ',
      unclear: '不明',
      questions: {
        freeBreathing: '普通に呼吸できますか？',
        chestPressure: '胸の痛みや圧迫感はありますか？',
        aloneOnBoard: '機内でお一人ですか？',
        needDoctor: '機内に医師が必要ですか？',
        betterOrWorse: '今、症状が悪くなっていますか？',
      },
    },
    flight: {
      title: '便名と患者情報',
      optional: '任意 – 乗務員向け一覧とPNG書き出しに表示されます',
      flightNumber: '便名',
      seat: '座席',
      age: '年齢（おおよそ）',
      sex: '性別',
      sexOptions: { m: '男性', f: '女性', d: 'その他' },
    },
    header: {
      crewView: '乗務員向け表示',
      crewViewAria: '乗務員向け表示を開く',
      showCrewLang: '乗務員の言語で表示',
      showPatientLang: '患者の言語で表示',
    },
    darkMode: {
      toggleLight: 'ダークモードにする',
      toggleDark: 'ライトモードにする',
    },
    vitalWarnings: {
      spo2Low: 'SpO₂ 94 %未満',
      spo2Critical: 'SpO₂ 90 %未満（危険）',
      hr: '脈拍が50–110回/分の範囲外',
      sys: '血圧が90–160 mmHgの範囲外',
      bz: '血糖値が70–200 mg/dLの範囲外',
      temperature: '体温が35.5–38.5 °Cの範囲外',
    },
    crewModal: {
      open: '乗務員向けの一覧を開く', title: '乗務員向けの一覧',
      empty: '記録された情報はありません。', answers: '回答',
      vitalHistory: 'バイタルサインの履歴', add: '+ 測定値',
      edit: '編集', delete: '削除', close: '閉じる',
      saveChanges: '変更を保存', editMeasurement: '測定値を編集',
    },
    export: {
      copyText: 'テキストをコピー', copied: 'コピーしました',
      copyFailed: 'コピーできません', savePng: '画像として保存 (PNG)',
      share: '共有 / AirDrop', download: 'ファイルをダウンロード',
      shareUnavailable: '共有できません。ファイルをダウンロードしてください',
      exportFailed: '書き出しできません', shareCancelled: '共有を中止しました',
      copyManually: 'テキストを選択してコピー:',
    },
    reset: {
      button: '端末内のデータを削除', title: 'すべての情報を削除しますか？',
      message: '端末内に保存された回答とバイタルサインの記録はすべて削除され、元に戻せません。',
      confirm: 'すべて削除', cancel: 'キャンセル',
    },
  },
  es: {
    ui: {
      appSubtitle: 'Ayuda de comunicación a bordo',
      navigation: 'Navegación',
      crewStep: 'Tripulación',
      patientStep: 'Paciente',
      intakeStep: 'Registro',
      phaseLabel: 'Fase 2 · Base de idiomas',
      placeholder: 'La navegación y el almacenamiento local están listos. La selección de idioma y los datos médicos se añadirán en fases posteriores.',
      disclaimer: 'Solo una ayuda de comunicación y documentación – no sustituye un diagnóstico médico ni los procedimientos de emergencia.',
      storageFull: 'Almacenamiento lleno: los cambios solo se conservarán hasta cerrar la aplicación.',
      storageUnavailable: 'Almacenamiento local no disponible: los cambios solo se conservarán hasta cerrar la aplicación.',
      resetFailed: 'No se pudieron eliminar los datos. Revise el almacenamiento local del dispositivo.',
      back: 'Atrás',
      continue: 'Continuar',
      availableSoon: 'Próximamente',
      unknownAnswer: 'Respuesta no disponible',
    },
    crewLanguage: {
      title: 'Idioma de la tripulación',
      prompt: '¿En qué idioma debe ver la tripulación la información?',
      options: { de: 'Deutsch', en: 'English' },
    },
    patientLanguage: {
      title: 'Idioma del paciente',
      prompt: '¿Qué idioma habla la persona afectada?',
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', ...ADDITIONAL_LANGUAGE_NAMES, fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: 'Registrar información',
      skmelTab: 'Cuestionario',
      vitalsTab: 'Signos vitales',
      painTab: 'Dolor',
      quickTab: 'Comprobación rápida',
      selectMultiple: 'Selección múltiple posible',
      addEntry: 'Añadir medición',
      history: 'Historial',
      emptyHistory: 'Aún no hay mediciones registradas.',
    },
    skmel: {
      s: {
        label: 'S · Síntomas',
        question: '¿Qué molestias tiene ahora mismo?',
        options: {
          chestPain: 'Dolor en el pecho', breathing: 'Dificultad para respirar', dizziness: 'Mareo',
          fainting: 'Desmayo', nausea: 'Náuseas', vomiting: 'Vómitos',
          headache: 'Dolor de cabeza', abdominalPain: 'Dolor abdominal',
          fever: 'Fiebre', bleeding: 'Sangrado', weakness: 'Debilidad',
        },
      },
      k: {
        label: 'K · Enfermedades (últimas 6 semanas)',
        question: '¿Ha estado enfermo/a o se ha operado en las últimas 6 semanas?',
        options: {
          heart: 'Enfermedad cardíaca', lungs: 'Enfermedad pulmonar', diabetes: 'Diabetes',
          seizures: 'Convulsiones / epilepsia', infection: 'Infección / fiebre',
          surgery: 'Cirugía', other: 'Otra enfermedad',
        },
      },
      a: {
        label: 'A · Alergias',
        question: '¿Tiene alergias? ¿A qué?',
        options: {
          medication: 'Medicamentos', food: 'Alimentos', insect: 'Picaduras de insectos',
          latex: 'Látex', other: 'Otra alergia', unsure: 'No sabe',
        },
      },
      m: {
        label: 'M · Medicación',
        question: '¿Qué medicamentos toma o ha tomado hoy?',
        options: {
          regular: 'Medicación habitual', today: 'Medicación tomada hoy',
          new: 'Medicación nueva', painRelief: 'Analgésico', insulin: 'Insulina',
          bloodThinner: 'Anticoagulante', inhaler: 'Inhalador para el asma',
          unsure: 'No sabe',
        },
      },
      e: {
        label: 'E · Suceso',
        question: '¿Qué ha ocurrido?',
        options: {
          fall: 'Caída', injury: 'Lesión', sudden: 'Comenzó de repente',
          duringFlight: 'Comenzó durante el vuelo', beforeFlight: 'Comenzó antes del vuelo',
          unconscious: 'Perdió el conocimiento', seizure: 'Convulsión', other: 'Otra cosa',
        },
      },
      l: {
        label: 'L · Última comida / bebida / alcohol',
        question: '¿Cuándo comió o bebió por última vez? ¿Tomó alcohol?',
        options: {
          under2h: 'Última comida hace menos de 2 horas',
          twoToSixHours: 'Última comida hace 2–6 horas',
          overSixHours: 'Última comida hace más de 6 horas',
          noMealToday: 'No ha comido hoy', water: 'Bebió agua',
          alcohol: 'Bebió alcohol', unsure: 'No sabe',
        },
      },
    },
    vitals: {
      bp: 'Presión arterial (PA)', systolic: 'SYS', diastolic: 'DIA',
      hr: 'Frecuencia cardíaca (FC)', bz: 'Glucosa en sangre (BZ)',
      spo2: 'Saturación de oxígeno (SpO₂)', temperature: 'Temperatura (T)',
      note: 'Nota', timestamp: 'Hora',
      units: { bp: 'mmHg', hr: 'latidos/min', spo2: '%', temperature: '°C' },
      glucoseUnitPending: 'Elija la unidad de glucosa antes de introducir el valor',
      glucoseUnit: 'Unidad de glucosa',
      saveMeasurement: 'Guardar medición',
      invalidInput: 'Introduzca valores dentro de los rangos indicados.',
      incompleteBp: 'Introduzca SYS y DIA juntos.',
      emptyMeasurement: 'Introduzca al menos una medición o una nota.',
      deleteMeasurement: 'Eliminar medición',
      deleteConfirm: '¿Eliminar esta medición?',
      quickValues: 'Valores rápidos',
    },
    pain: {
      title: 'Dolor',
      prompt: '¿Cuánto dolor tiene ahora mismo (0–10)?',
      scaleLabel: 'Escala de dolor',
      noPain: 'Sin dolor',
      worstPain: 'El peor dolor imaginable',
      bodyTitle: '¿Dónde le duele?',
      front: 'Frente',
      back: 'Espalda',
      selectedRegions: 'Zonas marcadas',
      noneSelected: 'Sin zonas marcadas',
      regions: {
        head: 'Cabeza', chest: 'Pecho', abdomen: 'Abdomen', back: 'Espalda',
        leftArm: 'Brazo izquierdo', rightArm: 'Brazo derecho',
        leftLeg: 'Pierna izquierda', rightLeg: 'Pierna derecha',
      },
    },
    quickCheck: {
      title: 'Comprobación rápida',
      prompt: 'Preguntas urgentes – pulse una respuesta',
      answeredAt: 'Respondido',
      yes: 'Sí',
      no: 'No',
      unclear: 'No claro',
      questions: {
        freeBreathing: '¿Puede respirar con normalidad?',
        chestPressure: '¿Tiene dolor o presión en el pecho?',
        aloneOnBoard: '¿Viaja solo/a a bordo?',
        needDoctor: '¿Necesita un médico a bordo?',
        betterOrWorse: '¿Está empeorando ahora?',
      },
    },
    flight: {
      title: 'Datos del vuelo y del paciente',
      optional: 'Opcional – aparece en el resumen de la tripulación y en la exportación PNG',
      flightNumber: 'Número de vuelo',
      seat: 'Asiento',
      age: 'Edad (aprox.)',
      sex: 'Sexo',
      sexOptions: { m: 'Masculino', f: 'Femenino', d: 'Diverso' },
    },
    header: {
      crewView: 'Vista de tripulación',
      crewViewAria: 'Abrir vista de tripulación',
      showCrewLang: 'Mostrar en el idioma de la tripulación',
      showPatientLang: 'Mostrar en el idioma del paciente',
    },
    darkMode: {
      toggleLight: 'Activar modo oscuro',
      toggleDark: 'Activar modo claro',
    },
    vitalWarnings: {
      spo2Low: 'SpO₂ por debajo del 94 %',
      spo2Critical: 'SpO₂ por debajo del 90 % – crítico',
      hr: 'Pulso fuera de 50–110 /min',
      sys: 'Presión arterial fuera de 90–160 mmHg',
      bz: 'Glucosa fuera de 70–200 mg/dL',
      temperature: 'Temperatura fuera de 35,5–38,5 °C',
    },
    crewModal: {
      open: 'Abrir resumen de la tripulación', title: 'Resumen para la tripulación',
      empty: 'Aún no se ha registrado información.', answers: 'Respuestas',
      vitalHistory: 'Historial de signos vitales', add: '+ Medición',
      edit: 'Editar', delete: 'Eliminar', close: 'Cerrar',
      saveChanges: 'Guardar cambios', editMeasurement: 'Editar medición',
    },
    export: {
      copyText: 'Copiar texto', copied: 'Texto copiado',
      copyFailed: 'No se pudo copiar', savePng: 'Guardar como imagen (PNG)',
      share: 'Compartir / AirDrop', download: 'Descargar archivo',
      shareUnavailable: 'Compartir no disponible – descargue el archivo',
      exportFailed: 'No se pudo exportar', shareCancelled: 'Compartir cancelado',
      copyManually: 'Texto para copiar manualmente:',
    },
    reset: {
      button: 'Eliminar datos locales', title: '¿Eliminar toda la información?',
      message: 'Todas las respuestas y signos vitales guardados localmente se eliminarán de forma permanente.',
      confirm: 'Eliminar todo', cancel: 'Cancelar',
    },
  },
} satisfies Record<'de' | 'en' | 'ja' | 'es', Translation>

function localizedCategory<C extends SkmelCategory>(
  category: C,
  content: PatientContent['skmel'][C],
): Translation['skmel'][C] {
  const ids = SKMEL_OPTION_IDS[category]
  if (content.answers.length !== ids.length) {
    throw new Error(`Unvollständige Antwortübersetzung für ${category}`)
  }
  const options = Object.fromEntries(ids.map((id, index) => [id, content.answers[index]]))
  return { label: content.label, question: content.question, options } as Translation['skmel'][C]
}

const localizedPatients = Object.fromEntries(
  Object.entries(additionalPatientTranslations).map(([code, content]) => [
    code,
    {
      ...coreTranslations.en,
      ui: { ...coreTranslations.en.ui, ...content.ui },
      intake: { ...coreTranslations.en.intake, ...content.intake },
      header: { ...coreTranslations.en.header, ...content.header },
      darkMode: content.darkMode,
      reset: content.reset,
      skmel: {
        s: localizedCategory('s', content.skmel.s),
        k: localizedCategory('k', content.skmel.k),
        a: localizedCategory('a', content.skmel.a),
        m: localizedCategory('m', content.skmel.m),
        e: localizedCategory('e', content.skmel.e),
        l: localizedCategory('l', content.skmel.l),
      },
      pain: content.pain,
      quickCheck: content.quickCheck,
    } satisfies Translation,
  ]),
) as Record<AdditionalPatientLang, Translation>

export const translations = {
  ...coreTranslations,
  ...localizedPatients,
} satisfies Record<PatientLang | CrewLang, Translation>

// Fremde/alte Sprachcodes werden bewusst auf Englisch zurückgeführt.
// Neue Crew-Sprachen benötigen nur einen Eintrag in translations und CrewLang.
export function getTranslation(lang: string | null | undefined): Translation {
  return lang && Object.prototype.hasOwnProperty.call(translations, lang)
    ? translations[lang as keyof typeof translations]
    : translations.en
}

export function getSkmelOptionLabel(
  lang: string | null | undefined,
  category: SkmelCategory,
  optionId: string,
): string {
  const options: Record<string, string> = getTranslation(lang).skmel[category].options
  return options[optionId] ?? getTranslation(lang).ui.unknownAnswer
}
