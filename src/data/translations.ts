import type { CrewLang, PatientLang, SkmelCategory } from '../types/medical'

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

export const LANGUAGE_CHOICES = [
  { code: 'de', name: 'Deutsch', available: true },
  { code: 'en', name: 'English', available: true },
  { code: 'ja', name: '日本語', available: true },
  { code: 'es', name: 'Español', available: false },
  { code: 'fr', name: 'Français', available: false },
  { code: 'tr', name: 'Türkçe', available: false },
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
    // BZ-Einheit und Umrechnung werden vor der Vitalwerte-Erfassung festgelegt.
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

export const translations = {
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
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: 'Angaben erfassen',
      skmelTab: 'Fragebogen',
      vitalsTab: 'Vitalwerte',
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
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: 'Record information',
      skmelTab: 'Questionnaire',
      vitalsTab: 'Vital signs',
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
      options: { de: 'Deutsch', en: 'English', ja: '日本語', es: 'Español', fr: 'Français', tr: 'Türkçe', zh: '中文', ar: 'العربية' },
    },
    intake: {
      title: '情報を記録',
      skmelTab: '質問票',
      vitalsTab: 'バイタルサイン',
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
} satisfies Record<PatientLang, Translation>

// Fremde/alte Sprachcodes werden bewusst auf Englisch zurückgeführt.
export function getTranslation(lang: string | null | undefined): Translation {
  return lang === 'de' || lang === 'en' || lang === 'ja' ? translations[lang] : translations.en
}

export function getSkmelOptionLabel(
  lang: string | null | undefined,
  category: SkmelCategory,
  optionId: string,
): string {
  const options: Record<string, string> = getTranslation(lang).skmel[category].options
  return options[optionId] ?? getTranslation(lang).ui.unknownAnswer
}
