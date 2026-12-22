import type { PatientLang, SkmelCategory } from '../types/medical'
import type { SKMEL_OPTION_IDS, Translation } from './translations'

export type AdditionalPatientLang = Exclude<PatientLang, 'de' | 'en' | 'ja' | 'es'>
type StringTuple<T extends readonly unknown[]> =
  T extends readonly [unknown, ...infer Rest] ? readonly [string, ...StringTuple<Rest>] : readonly []
type AnswerTuple<C extends SkmelCategory> = StringTuple<(typeof SKMEL_OPTION_IDS)[C]>

// Für Patient:innen sichtbare Texte sind pro Sprache vollständig. Reine Crew-Bereiche
// (Vitalwerte, Crew-Modal, Export) werden in translations.ts aus Englisch ergänzt und
// sind in der App ausschließlich in der gewählten Crew-Sprache sichtbar.
export type PatientContent = {
  ui: Pick<Translation['ui'], 'appSubtitle' | 'back' | 'disclaimer' | 'storageFull' | 'storageUnavailable' | 'resetFailed' | 'unknownAnswer'>
  intake: Pick<Translation['intake'], 'title' | 'skmelTab' | 'painTab' | 'quickTab' | 'selectMultiple'>
  header: Pick<Translation['header'], 'showCrewLang' | 'showPatientLang'>
  darkMode: Translation['darkMode']
  reset: Translation['reset']
  skmel: {
    [C in SkmelCategory]: {
      label: string
      question: string
      answers: AnswerTuple<C>
    }
  }
  pain: Translation['pain']
  quickCheck: Translation['quickCheck']
}

export const additionalPatientTranslations = {
  el: {
    ui: {
      appSubtitle: 'Βοήθεια επικοινωνίας εν πτήσει',
      back: 'Πίσω',
      disclaimer: 'Μόνο για επικοινωνία και καταγραφή – δεν υποκαθιστά ιατρική διάγνωση ή διαδικασίες έκτακτης ανάγκης.',
      storageFull: 'Ο αποθηκευτικός χώρος της συσκευής είναι γεμάτος: οι αλλαγές θα χαθούν όταν κλείσετε την εφαρμογή.',
      storageUnavailable: 'Η τοπική αποθήκευση δεν είναι διαθέσιμη: οι αλλαγές θα χαθούν όταν κλείσετε την εφαρμογή.',
      resetFailed: 'Δεν ήταν δυνατή η διαγραφή των δεδομένων. Ελέγξτε τον αποθηκευτικό χώρο της συσκευής.',
      unknownAnswer: 'Η απάντηση δεν είναι διαθέσιμη',
    },
    intake: {
      title: 'Καταγραφή πληροφοριών',
      skmelTab: 'Ερωτηματολόγιο',
      painTab: 'Πόνος',
      quickTab: 'Γρήγορες ερωτήσεις',
      selectMultiple: 'Μπορείτε να επιλέξετε περισσότερες από μία απαντήσεις',
    },
    header: {
      showCrewLang: 'Εμφάνιση στη γλώσσα του πληρώματος',
      showPatientLang: 'Εμφάνιση στη γλώσσα του ασθενούς',
    },
    darkMode: {
      toggleLight: 'Ενεργοποίηση σκοτεινής λειτουργίας',
      toggleDark: 'Ενεργοποίηση φωτεινής λειτουργίας',
    },
    reset: {
      button: 'Διαγραφή τοπικών δεδομένων',
      title: 'Να διαγραφούν όλες οι πληροφορίες;',
      message: 'Όλες οι τοπικά αποθηκευμένες απαντήσεις και μετρήσεις θα διαγραφούν οριστικά.',
      confirm: 'Διαγραφή όλων',
      cancel: 'Ακύρωση',
    },
    skmel: {
      s: {
        label: 'S · Συμπτώματα',
        question: 'Ποια συμπτώματα έχετε αυτή τη στιγμή;',
        answers: ['Πόνος στο στήθος', 'Δυσκολία στην αναπνοή', 'Ζάλη', 'Λιποθυμία', 'Ναυτία', 'Έμετος', 'Πονοκέφαλος', 'Πόνος στην κοιλιά', 'Πυρετός', 'Αιμορραγία', 'Αδυναμία'],
      },
      k: {
        label: 'K · Ασθένειες (τελευταίες 6 εβδομάδες)',
        question: 'Αρρωστήσατε ή υποβληθήκατε σε χειρουργική επέμβαση τις τελευταίες 6 εβδομάδες;',
        answers: ['Καρδιοπάθεια', 'Πνευμονοπάθεια', 'Διαβήτης', 'Επιληπτικές κρίσεις / επιληψία', 'Λοίμωξη / πυρετός', 'Χειρουργική επέμβαση', 'Άλλη πάθηση'],
      },
      a: {
        label: 'A · Αλλεργίες',
        question: 'Έχετε αλλεργίες; Αν ναι, σε τι;',
        answers: ['Φάρμακα', 'Τρόφιμα', 'Τσιμπήματα εντόμων', 'Λάτεξ', 'Άλλη αλλεργία', 'Δεν είναι γνωστό'],
      },
      m: {
        label: 'M · Φάρμακα',
        question: 'Ποια φάρμακα παίρνετε τακτικά ή πήρατε σήμερα;',
        answers: ['Φάρμακα που παίρνω τακτικά', 'Φάρμακα που πήρα σήμερα', 'Νέο φάρμακο', 'Παυσίπονο', 'Ινσουλίνη', 'Αντιπηκτικά', 'Εισπνεόμενη αγωγή για το άσθμα', 'Δεν είναι γνωστό'],
      },
      e: {
        label: 'E · Συμβάν',
        question: 'Τι συνέβη;',
        answers: ['Πτώση', 'Τραυματισμός', 'Ξεκίνησε ξαφνικά', 'Ξεκίνησε κατά τη διάρκεια της πτήσης', 'Ξεκίνησε πριν από την πτήση', 'Απώλεια συνείδησης', 'Επιληπτική κρίση', 'Κάτι άλλο'],
      },
      l: {
        label: 'L · Τελευταίο γεύμα / ποτό / αλκοόλ',
        question: 'Πότε φάγατε ή ήπιατε κάτι τελευταία φορά; Ήπιατε αλκοόλ;',
        answers: ['Τελευταίο γεύμα πριν από λιγότερο από 2 ώρες', 'Τελευταίο γεύμα πριν από 2–6 ώρες', 'Τελευταίο γεύμα πριν από περισσότερες από 6 ώρες', 'Δεν έφαγα σήμερα', 'Ήπια νερό', 'Ήπια αλκοόλ', 'Δεν είναι γνωστό'],
      },
    },
    pain: {
      title: 'Πόνος',
      prompt: 'Πόσο έντονος είναι ο πόνος σας αυτή τη στιγμή (0–10);',
      scaleLabel: 'Κλίμακα πόνου',
      noPain: 'Καθόλου πόνος',
      worstPain: 'Ο χειρότερος πόνος που μπορείτε να φανταστείτε',
      bodyTitle: 'Πού πονάτε;',
      front: 'Μπροστά',
      back: 'Πίσω',
      selectedRegions: 'Σημειωμένες περιοχές',
      noneSelected: 'Δεν έχουν σημειωθεί περιοχές',
      regions: {
        head: 'Κεφάλι',
        chest: 'Στήθος',
        abdomen: 'Κοιλιά',
        back: 'Πλάτη',
        leftArm: 'Αριστερό χέρι',
        rightArm: 'Δεξί χέρι',
        leftLeg: 'Αριστερό πόδι',
        rightLeg: 'Δεξί πόδι',
      },
    },
    quickCheck: {
      title: 'Γρήγορες ερωτήσεις',
      prompt: 'Επείγουσες ερωτήσεις – επιλέξτε μια απάντηση',
      answeredAt: 'Απαντήθηκε',
      yes: 'Ναι',
      no: 'Όχι',
      unclear: 'Δεν είμαι σίγουρος/η',
      questions: {
        freeBreathing: 'Μπορείτε να αναπνεύσετε κανονικά;',
        chestPressure: 'Έχετε πόνο ή πίεση στο στήθος;',
        aloneOnBoard: 'Ταξιδεύετε μόνος/η στο αεροπλάνο;',
        needDoctor: 'Χρειάζεστε γιατρό στο αεροπλάνο;',
        betterOrWorse: 'Χειροτερεύει η κατάστασή σας αυτή τη στιγμή;',
      },
    },
  },
  tr: {
    ui: {
      appSubtitle: 'Uçakta iletişim desteği',
      back: 'Geri',
      disclaimer: 'Yalnızca iletişim ve kayıt amacıyla kullanılır; doktor teşhisinin veya acil durum prosedürlerinin yerini almaz.',
      storageFull: 'Cihazın depolama alanı dolu: değişiklikler uygulama kapatıldığında kaybolacaktır.',
      storageUnavailable: 'Yerel depolama kullanılamıyor: değişiklikler uygulama kapatıldığında kaybolacaktır.',
      resetFailed: 'Veriler silinemedi. Lütfen cihazın depolama alanını kontrol edin.',
      unknownAnswer: 'Yanıt mevcut değil',
    },
    intake: {
      title: 'Bilgileri kaydet',
      skmelTab: 'Anket',
      painTab: 'Ağrı',
      quickTab: 'Hızlı sorular',
      selectMultiple: 'Birden fazla yanıt seçebilirsiniz',
    },
    header: {
      showCrewLang: 'Mürettebatın dilinde göster',
      showPatientLang: 'Hastanın dilinde göster',
    },
    darkMode: {
      toggleLight: 'Koyu modu aç',
      toggleDark: 'Açık modu aç',
    },
    reset: {
      button: 'Yerel verileri sil',
      title: 'Tüm bilgiler silinsin mi?',
      message: 'Yerel olarak kaydedilen tüm yanıtlar ve ölçümler kalıcı olarak silinecektir.',
      confirm: 'Tümünü sil',
      cancel: 'İptal',
    },
    skmel: {
      s: {
        label: 'S · Belirtiler',
        question: 'Şu anda hangi şikâyetleriniz var?',
        answers: ['Göğüs ağrısı', 'Nefes darlığı', 'Baş dönmesi', 'Bayılma', 'Bulantı', 'Kusma', 'Baş ağrısı', 'Karın ağrısı', 'Ateş', 'Kanama', 'Hâlsizlik'],
      },
      k: {
        label: 'K · Hastalıklar (son 6 hafta)',
        question: 'Son 6 haftada bir hastalık geçirdiniz veya ameliyat oldunuz mu?',
        answers: ['Kalp hastalığı', 'Akciğer hastalığı', 'Diyabet', 'Nöbet / epilepsi', 'Enfeksiyon / ateş', 'Ameliyat', 'Başka bir hastalık'],
      },
      a: {
        label: 'A · Alerjiler',
        question: 'Alerjiniz var mı? Varsa neye karşı?',
        answers: ['İlaçlar', 'Yiyecekler', 'Böcek sokmaları', 'Lateks', 'Başka bir alerji', 'Bilinmiyor'],
      },
      m: {
        label: 'M · İlaçlar',
        question: 'Hangi ilaçları düzenli kullanıyorsunuz veya bugün aldınız?',
        answers: ['Düzenli kullanılan ilaçlar', 'Bugün alınan ilaçlar', 'Yeni bir ilaç', 'Ağrı kesici', 'İnsülin', 'Kan sulandırıcı', 'Astım inhaleri', 'Bilinmiyor'],
      },
      e: {
        label: 'E · Olay',
        question: 'Ne oldu?',
        answers: ['Düşme', 'Yaralanma', 'Aniden başladı', 'Uçuş sırasında başladı', 'Uçuştan önce başladı', 'Bilinç kaybı', 'Nöbet', 'Başka bir olay'],
      },
      l: {
        label: 'L · Son öğün / içecek / alkol',
        question: 'En son ne zaman yemek yediniz veya bir şey içtiniz? Alkol aldınız mı?',
        answers: ['Son öğün 2 saatten kısa süre önce', 'Son öğün 2–6 saat önce', 'Son öğün 6 saatten uzun süre önce', 'Bugün yemek yemedim', 'Su içtim', 'Alkol aldım', 'Bilinmiyor'],
      },
    },
    pain: {
      title: 'Ağrı',
      prompt: 'Şu anda ağrınız ne kadar şiddetli (0–10)?',
      scaleLabel: 'Ağrı ölçeği',
      noPain: 'Ağrı yok',
      worstPain: 'Hayal edilebilecek en şiddetli ağrı',
      bodyTitle: 'Nereniz ağrıyor?',
      front: 'Ön taraf',
      back: 'Arka taraf',
      selectedRegions: 'İşaretlenen bölgeler',
      noneSelected: 'İşaretlenen bölge yok',
      regions: {
        head: 'Baş',
        chest: 'Göğüs',
        abdomen: 'Karın',
        back: 'Sırt',
        leftArm: 'Sol kol',
        rightArm: 'Sağ kol',
        leftLeg: 'Sol bacak',
        rightLeg: 'Sağ bacak',
      },
    },
    quickCheck: {
      title: 'Hızlı sorular',
      prompt: 'Acil sorular – bir yanıt seçin',
      answeredAt: 'Yanıtlandı',
      yes: 'Evet',
      no: 'Hayır',
      unclear: 'Bilmiyorum',
      questions: {
        freeBreathing: 'Rahatça nefes alabiliyor musunuz?',
        chestPressure: 'Göğsünüzde ağrı veya baskı var mı?',
        aloneOnBoard: 'Uçakta yalnız mı seyahat ediyorsunuz?',
        needDoctor: 'Uçakta bir doktora ihtiyacınız var mı?',
        betterOrWorse: 'Şu anda durumunuz kötüleşiyor mu?',
      },
    },
  },
  pl: {
    ui: { appSubtitle: 'Pomoc w komunikacji na pokładzie', back: 'Wstecz', disclaimer: 'Wyłącznie pomoc w komunikacji i dokumentacji – nie zastępuje diagnozy lekarskiej ani procedur ratunkowych.', storageFull: 'Pamięć urządzenia jest pełna: zmiany zostaną utracone po zamknięciu aplikacji.', storageUnavailable: 'Nie można zapisać danych lokalnie: zmiany zostaną utracone po zamknięciu aplikacji.', resetFailed: 'Nie można usunąć danych. Sprawdź pamięć urządzenia.', unknownAnswer: 'Odpowiedź niedostępna' },
    intake: { title: 'Zapisz informacje', skmelTab: 'Kwestionariusz', painTab: 'Ból', quickTab: 'Szybkie pytania', selectMultiple: 'Można wybrać kilka odpowiedzi' },
    header: { showCrewLang: 'Pokaż w języku załogi', showPatientLang: 'Pokaż w języku pacjenta' },
    darkMode: { toggleLight: 'Włącz tryb ciemny', toggleDark: 'Włącz tryb jasny' },
    reset: { button: 'Usuń dane lokalne', title: 'Usunąć wszystkie informacje?', message: 'Wszystkie zapisane lokalnie odpowiedzi i pomiary zostaną trwale usunięte.', confirm: 'Usuń wszystko', cancel: 'Anuluj' },
    skmel: {
      s: { label: 'S · Objawy', question: 'Jakie objawy występują teraz?', answers: ['Ból w klatce piersiowej', 'Trudności w oddychaniu', 'Zawroty głowy', 'Omdlenie', 'Nudności', 'Wymioty', 'Ból głowy', 'Ból brzucha', 'Gorączka', 'Krwawienie', 'Osłabienie'] },
      k: { label: 'K · Choroby (ostatnie 6 tygodni)', question: 'Czy w ostatnich 6 tygodniach wystąpiła choroba lub operacja?', answers: ['Choroba serca', 'Choroba płuc', 'Cukrzyca', 'Drgawki / padaczka', 'Zakażenie / gorączka', 'Operacja', 'Inna choroba'] },
      a: { label: 'A · Alergie', question: 'Czy masz alergie? Na co?', answers: ['Leki', 'Żywność', 'Użądlenia owadów', 'Lateks', 'Inna alergia', 'Nie wiadomo'] },
      m: { label: 'M · Leki', question: 'Jakie leki przyjmujesz lub przyjąłeś/przyjęłaś dzisiaj?', answers: ['Leki przyjmowane regularnie', 'Leki przyjęte dzisiaj', 'Nowy lek', 'Lek przeciwbólowy', 'Insulina', 'Lek przeciwzakrzepowy', 'Inhalator na astmę', 'Nie wiadomo'] },
      e: { label: 'E · Zdarzenie', question: 'Co się stało?', answers: ['Upadek', 'Uraz', 'Nagły początek', 'Początek w trakcie lotu', 'Początek przed lotem', 'Utrata przytomności', 'Atak drgawek', 'Coś innego'] },
      l: { label: 'L · Ostatni posiłek / napoje / alkohol', question: 'Kiedy ostatnio coś zjadłeś lub wypiłeś? Czy był to alkohol?', answers: ['Ostatni posiłek mniej niż 2 godziny temu', 'Ostatni posiłek 2–6 godzin temu', 'Ostatni posiłek ponad 6 godzin temu', 'Dzisiaj bez posiłku', 'Wypita woda', 'Wypity alkohol', 'Nie wiadomo'] },
    },
    pain: { title: 'Ból', prompt: 'Jak silny jest teraz ból (0–10)?', scaleLabel: 'Skala bólu', noPain: 'Bez bólu', worstPain: 'Najsilniejszy wyobrażalny ból', bodyTitle: 'Gdzie boli?', front: 'Przód', back: 'Tył', selectedRegions: 'Zaznaczone miejsca', noneSelected: 'Nie zaznaczono miejsc', regions: { head: 'Głowa', chest: 'Klatka piersiowa', abdomen: 'Brzuch', back: 'Plecy', leftArm: 'Lewa ręka', rightArm: 'Prawa ręka', leftLeg: 'Lewa noga', rightLeg: 'Prawa noga' } },
    quickCheck: { title: 'Szybkie pytania', prompt: 'Pilne pytania – wybierz odpowiedź', answeredAt: 'Odpowiedziano', yes: 'Tak', no: 'Nie', unclear: 'Nie wiadomo', questions: { freeBreathing: 'Czy możesz swobodnie oddychać?', chestPressure: 'Czy odczuwasz ból lub ucisk w klatce piersiowej?', aloneOnBoard: 'Czy podróżujesz samodzielnie?', needDoctor: 'Czy potrzebujesz lekarza na pokładzie?', betterOrWorse: 'Czy teraz czujesz się gorzej?' } },
  },
  cs: {
    ui: { appSubtitle: 'Pomoc při komunikaci na palubě', back: 'Zpět', disclaimer: 'Pouze pomůcka pro komunikaci a záznam – nenahrazuje lékařskou diagnózu ani nouzové postupy.', storageFull: 'Úložiště je plné: změny se po zavření aplikace ztratí.', storageUnavailable: 'Nelze ukládat místně: změny se po zavření aplikace ztratí.', resetFailed: 'Data nelze smazat. Zkontrolujte úložiště zařízení.', unknownAnswer: 'Odpověď není dostupná' },
    intake: { title: 'Zaznamenat údaje', skmelTab: 'Dotazník', painTab: 'Bolest', quickTab: 'Rychlé otázky', selectMultiple: 'Můžete vybrat více odpovědí' },
    header: { showCrewLang: 'Zobrazit v jazyce posádky', showPatientLang: 'Zobrazit v jazyce pacienta' },
    darkMode: { toggleLight: 'Zapnout tmavý režim', toggleDark: 'Zapnout světlý režim' },
    reset: { button: 'Smazat místní údaje', title: 'Smazat všechny údaje?', message: 'Všechny místně uložené odpovědi a měření budou trvale smazány.', confirm: 'Smazat vše', cancel: 'Zrušit' },
    skmel: {
      s: { label: 'S · Příznaky', question: 'Jaké potíže máte právě teď?', answers: ['Bolest na hrudi', 'Potíže s dýcháním', 'Závratě', 'Mdloby', 'Nevolnost', 'Zvracení', 'Bolest hlavy', 'Bolest břicha', 'Horečka', 'Krvácení', 'Slabost'] },
      k: { label: 'K · Nemoci (posledních 6 týdnů)', question: 'Měli jste v posledních 6 týdnech nemoc nebo operaci?', answers: ['Srdeční onemocnění', 'Plicní onemocnění', 'Cukrovka', 'Křeče / epilepsie', 'Infekce / horečka', 'Operace', 'Jiné onemocnění'] },
      a: { label: 'A · Alergie', question: 'Máte nějaké alergie? Na co?', answers: ['Léky', 'Potraviny', 'Bodnutí hmyzem', 'Latex', 'Jiná alergie', 'Není známo'] },
      m: { label: 'M · Léky', question: 'Jaké léky užíváte nebo jste dnes užili?', answers: ['Pravidelně užívané léky', 'Léky užité dnes', 'Nový lék', 'Lék proti bolesti', 'Inzulín', 'Lék na ředění krve', 'Inhalátor na astma', 'Není známo'] },
      e: { label: 'E · Událost', question: 'Co se stalo?', answers: ['Pád', 'Zranění', 'Začalo to náhle', 'Začalo to během letu', 'Začalo to před letem', 'Ztráta vědomí', 'Záchvat křečí', 'Něco jiného'] },
      l: { label: 'L · Poslední jídlo / nápoje / alkohol', question: 'Kdy jste naposledy jedli nebo pili? Pili jste alkohol?', answers: ['Poslední jídlo před méně než 2 hodinami', 'Poslední jídlo před 2–6 hodinami', 'Poslední jídlo před více než 6 hodinami', 'Dnes bez jídla', 'Pil(a) vodu', 'Pil(a) alkohol', 'Není známo'] },
    },
    pain: { title: 'Bolest', prompt: 'Jak silná je vaše bolest právě teď (0–10)?', scaleLabel: 'Stupnice bolesti', noPain: 'Žádná bolest', worstPain: 'Nejhorší představitelná bolest', bodyTitle: 'Kde vás to bolí?', front: 'Přední strana', back: 'Zadní strana', selectedRegions: 'Označená místa', noneSelected: 'Žádná místa nejsou označena', regions: { head: 'Hlava', chest: 'Hrudník', abdomen: 'Břicho', back: 'Záda', leftArm: 'Levá paže', rightArm: 'Pravá paže', leftLeg: 'Levá noha', rightLeg: 'Pravá noha' } },
    quickCheck: { title: 'Rychlé otázky', prompt: 'Naléhavé otázky – vyberte odpověď', answeredAt: 'Zodpovězeno', yes: 'Ano', no: 'Ne', unclear: 'Nevím', questions: { freeBreathing: 'Můžete volně dýchat?', chestPressure: 'Máte bolest nebo tlak na hrudi?', aloneOnBoard: 'Cestujete na palubě sami?', needDoctor: 'Potřebujete na palubě lékaře?', betterOrWorse: 'Zhoršuje se váš stav právě teď?' } },
  },
  sk: {
    ui: { appSubtitle: 'Pomoc pri komunikácii na palube', back: 'Späť', disclaimer: 'Len pomôcka na komunikáciu a záznam – nenahrádza lekársku diagnózu ani núdzové postupy.', storageFull: 'Úložisko je plné: zmeny sa po zatvorení aplikácie stratia.', storageUnavailable: 'Nedá sa ukladať lokálne: zmeny sa po zatvorení aplikácie stratia.', resetFailed: 'Údaje nemožno vymazať. Skontrolujte úložisko zariadenia.', unknownAnswer: 'Odpoveď nie je dostupná' },
    intake: { title: 'Zaznamenať údaje', skmelTab: 'Dotazník', painTab: 'Bolesť', quickTab: 'Rýchle otázky', selectMultiple: 'Môžete vybrať viac odpovedí' },
    header: { showCrewLang: 'Zobraziť v jazyku posádky', showPatientLang: 'Zobraziť v jazyku pacienta' },
    darkMode: { toggleLight: 'Zapnúť tmavý režim', toggleDark: 'Zapnúť svetlý režim' },
    reset: { button: 'Vymazať lokálne údaje', title: 'Vymazať všetky údaje?', message: 'Všetky lokálne uložené odpovede a merania sa natrvalo vymažú.', confirm: 'Vymazať všetko', cancel: 'Zrušiť' },
    skmel: {
      s: { label: 'S · Príznaky', question: 'Aké ťažkosti máte práve teraz?', answers: ['Bolesť na hrudníku', 'Ťažkosti s dýchaním', 'Závraty', 'Mdloby', 'Nevoľnosť', 'Vracanie', 'Bolesť hlavy', 'Bolesť brucha', 'Horúčka', 'Krvácanie', 'Slabosť'] },
      k: { label: 'K · Choroby (posledných 6 týždňov)', question: 'Mali ste v posledných 6 týždňoch chorobu alebo operáciu?', answers: ['Ochorenie srdca', 'Ochorenie pľúc', 'Cukrovka', 'Kŕče / epilepsia', 'Infekcia / horúčka', 'Operácia', 'Iné ochorenie'] },
      a: { label: 'A · Alergie', question: 'Máte alergie? Na čo?', answers: ['Lieky', 'Potraviny', 'Bodnutie hmyzom', 'Latex', 'Iná alergia', 'Nie je známe'] },
      m: { label: 'M · Lieky', question: 'Aké lieky užívate alebo ste dnes užili?', answers: ['Pravidelne užívané lieky', 'Lieky užité dnes', 'Nový liek', 'Liek proti bolesti', 'Inzulín', 'Liek na riedenie krvi', 'Inhalátor na astmu', 'Nie je známe'] },
      e: { label: 'E · Udalosť', question: 'Čo sa stalo?', answers: ['Pád', 'Zranenie', 'Začalo sa to náhle', 'Začalo sa to počas letu', 'Začalo sa to pred letom', 'Strata vedomia', 'Záchvat kŕčov', 'Niečo iné'] },
      l: { label: 'L · Posledné jedlo / nápoje / alkohol', question: 'Kedy ste naposledy jedli alebo pili? Pili ste alkohol?', answers: ['Posledné jedlo pred menej ako 2 hodinami', 'Posledné jedlo pred 2–6 hodinami', 'Posledné jedlo pred viac ako 6 hodinami', 'Dnes bez jedla', 'Pil(a) vodu', 'Pil(a) alkohol', 'Nie je známe'] },
    },
    pain: { title: 'Bolesť', prompt: 'Aká silná je vaša bolesť práve teraz (0–10)?', scaleLabel: 'Stupnica bolesti', noPain: 'Žiadna bolesť', worstPain: 'Najhoršia predstaviteľná bolesť', bodyTitle: 'Kde vás to bolí?', front: 'Predná strana', back: 'Zadná strana', selectedRegions: 'Označené miesta', noneSelected: 'Žiadne miesta nie sú označené', regions: { head: 'Hlava', chest: 'Hrudník', abdomen: 'Brucho', back: 'Chrbát', leftArm: 'Ľavá ruka', rightArm: 'Pravá ruka', leftLeg: 'Ľavá noha', rightLeg: 'Pravá noha' } },
    quickCheck: { title: 'Rýchle otázky', prompt: 'Naliehavé otázky – vyberte odpoveď', answeredAt: 'Zodpovedané', yes: 'Áno', no: 'Nie', unclear: 'Neviem', questions: { freeBreathing: 'Môžete voľne dýchať?', chestPressure: 'Máte bolesť alebo tlak na hrudníku?', aloneOnBoard: 'Cestujete na palube sami?', needDoctor: 'Potrebujete na palube lekára?', betterOrWorse: 'Zhoršuje sa váš stav práve teraz?' } },
  },
  hu: {
    ui: { appSubtitle: 'Kommunikációs segítség a fedélzeten', back: 'Vissza', disclaimer: 'Csak kommunikációs és dokumentációs segítség – nem helyettesíti az orvosi diagnózist vagy a vészhelyzeti eljárásokat.', storageFull: 'A tárhely megtelt: a módosítások az alkalmazás bezárásakor elvesznek.', storageUnavailable: 'A helyi mentés nem érhető el: a módosítások az alkalmazás bezárásakor elvesznek.', resetFailed: 'Az adatok nem törölhetők. Ellenőrizze a készülék tárhelyét.', unknownAnswer: 'A válasz nem érhető el' },
    intake: { title: 'Adatok rögzítése', skmelTab: 'Kérdőív', painTab: 'Fájdalom', quickTab: 'Gyorskérdések', selectMultiple: 'Több válasz is megjelölhető' },
    header: { showCrewLang: 'Megjelenítés a személyzet nyelvén', showPatientLang: 'Megjelenítés a beteg nyelvén' },
    darkMode: { toggleLight: 'Sötét mód bekapcsolása', toggleDark: 'Világos mód bekapcsolása' },
    reset: { button: 'Helyi adatok törlése', title: 'Törli az összes adatot?', message: 'Minden helyben tárolt válasz és mérés véglegesen törlődik.', confirm: 'Összes törlése', cancel: 'Mégse' },
    skmel: {
      s: { label: 'S · Tünetek', question: 'Milyen panaszai vannak most?', answers: ['Mellkasi fájdalom', 'Nehézlégzés', 'Szédülés', 'Ájulás', 'Hányinger', 'Hányás', 'Fejfájás', 'Hasfájás', 'Láz', 'Vérzés', 'Gyengeség'] },
      k: { label: 'K · Betegségek (elmúlt 6 hét)', question: 'Volt betegsége vagy műtétje az elmúlt 6 hétben?', answers: ['Szívbetegség', 'Tüdőbetegség', 'Cukorbetegség', 'Görcsroham / epilepszia', 'Fertőzés / láz', 'Műtét', 'Más betegség'] },
      a: { label: 'A · Allergiák', question: 'Van allergiája? Mire?', answers: ['Gyógyszerek', 'Ételek', 'Rovarcsípés', 'Latex', 'Más allergia', 'Nem ismert'] },
      m: { label: 'M · Gyógyszerek', question: 'Milyen gyógyszereket szed vagy vett be ma?', answers: ['Rendszeresen szedett gyógyszer', 'Ma bevett gyógyszer', 'Új gyógyszer', 'Fájdalomcsillapító', 'Inzulin', 'Véralvadásgátló', 'Asztma inhalátor', 'Nem ismert'] },
      e: { label: 'E · Esemény', question: 'Mi történt?', answers: ['Elesett', 'Megsérült', 'Hirtelen kezdődött', 'Repülés közben kezdődött', 'Repülés előtt kezdődött', 'Elvesztette az eszméletét', 'Görcsroham', 'Valami más'] },
      l: { label: 'L · Utolsó étkezés / ital / alkohol', question: 'Mikor evett vagy ivott utoljára? Fogyasztott alkoholt?', answers: ['Utolsó étkezés kevesebb mint 2 órája', 'Utolsó étkezés 2–6 órája', 'Utolsó étkezés több mint 6 órája', 'Ma még nem evett', 'Vizet ivott', 'Alkoholt ivott', 'Nem ismert'] },
    },
    pain: { title: 'Fájdalom', prompt: 'Mennyire erős a fájdalma most (0–10)?', scaleLabel: 'Fájdalomskála', noPain: 'Nincs fájdalom', worstPain: 'Elképzelhető legerősebb fájdalom', bodyTitle: 'Hol fáj?', front: 'Elöl', back: 'Hátul', selectedRegions: 'Megjelölt területek', noneSelected: 'Nincs megjelölt terület', regions: { head: 'Fej', chest: 'Mellkas', abdomen: 'Has', back: 'Hát', leftArm: 'Bal kar', rightArm: 'Jobb kar', leftLeg: 'Bal láb', rightLeg: 'Jobb láb' } },
    quickCheck: { title: 'Gyorskérdések', prompt: 'Sürgős kérdések – válasszon', answeredAt: 'Megválaszolva', yes: 'Igen', no: 'Nem', unclear: 'Nem tudom', questions: { freeBreathing: 'Tud szabadon lélegezni?', chestPressure: 'Van mellkasi fájdalma vagy nyomásérzése?', aloneOnBoard: 'Egyedül utazik a fedélzeten?', needDoctor: 'Szüksége van orvosra a fedélzeten?', betterOrWorse: 'Most rosszabbodik az állapota?' } },
  },
  ro: {
    ui: { appSubtitle: 'Ajutor pentru comunicare la bord', back: 'Înapoi', disclaimer: 'Doar un ajutor pentru comunicare și documentare – nu înlocuiește diagnosticul medical sau procedurile de urgență.', storageFull: 'Spațiul de stocare este plin: modificările se vor pierde la închiderea aplicației.', storageUnavailable: 'Salvarea locală nu este disponibilă: modificările se vor pierde la închiderea aplicației.', resetFailed: 'Datele nu pot fi șterse. Verificați spațiul de stocare.', unknownAnswer: 'Răspuns indisponibil' },
    intake: { title: 'Înregistrați informații', skmelTab: 'Chestionar', painTab: 'Durere', quickTab: 'Întrebări rapide', selectMultiple: 'Puteți alege mai multe răspunsuri' },
    header: { showCrewLang: 'Afișați în limba echipajului', showPatientLang: 'Afișați în limba pacientului' },
    darkMode: { toggleLight: 'Activați modul întunecat', toggleDark: 'Activați modul luminos' },
    reset: { button: 'Ștergeți datele locale', title: 'Ștergeți toate informațiile?', message: 'Toate răspunsurile și măsurătorile stocate local vor fi șterse definitiv.', confirm: 'Ștergeți tot', cancel: 'Anulați' },
    skmel: {
      s: { label: 'S · Simptome', question: 'Ce simptome aveți acum?', answers: ['Durere în piept', 'Dificultăți de respirație', 'Amețeală', 'Leșin', 'Greață', 'Vărsături', 'Durere de cap', 'Durere abdominală', 'Febră', 'Sângerare', 'Slăbiciune'] },
      k: { label: 'K · Boli (ultimele 6 săptămâni)', question: 'Ați avut o boală sau o operație în ultimele 6 săptămâni?', answers: ['Boală de inimă', 'Boală pulmonară', 'Diabet', 'Convulsii / epilepsie', 'Infecție / febră', 'Operație', 'Altă boală'] },
      a: { label: 'A · Alergii', question: 'Aveți alergii? La ce?', answers: ['Medicamente', 'Alimente', 'Înțepături de insecte', 'Latex', 'Altă alergie', 'Nu se știe'] },
      m: { label: 'M · Medicamente', question: 'Ce medicamente luați sau ați luat astăzi?', answers: ['Medicamente luate regulat', 'Medicamente luate astăzi', 'Medicament nou', 'Calmant', 'Insulină', 'Anticoagulant', 'Inhalator pentru astm', 'Nu se știe'] },
      e: { label: 'E · Eveniment', question: 'Ce s-a întâmplat?', answers: ['Cădere', 'Accidentare', 'A început brusc', 'A început în timpul zborului', 'A început înainte de zbor', 'Pierderea cunoștinței', 'Convulsie', 'Altceva'] },
      l: { label: 'L · Ultima masă / băuturi / alcool', question: 'Când ați mâncat sau băut ultima dată? Ați consumat alcool?', answers: ['Ultima masă acum mai puțin de 2 ore', 'Ultima masă acum 2–6 ore', 'Ultima masă acum peste 6 ore', 'Nu a mâncat astăzi', 'A băut apă', 'A băut alcool', 'Nu se știe'] },
    },
    pain: { title: 'Durere', prompt: 'Cât de puternică este durerea acum (0–10)?', scaleLabel: 'Scara durerii', noPain: 'Fără durere', worstPain: 'Cea mai puternică durere imaginabilă', bodyTitle: 'Unde vă doare?', front: 'Față', back: 'Spate', selectedRegions: 'Zone marcate', noneSelected: 'Nicio zonă marcată', regions: { head: 'Cap', chest: 'Piept', abdomen: 'Abdomen', back: 'Spate', leftArm: 'Braț stâng', rightArm: 'Braț drept', leftLeg: 'Picior stâng', rightLeg: 'Picior drept' } },
    quickCheck: { title: 'Întrebări rapide', prompt: 'Întrebări urgente – alegeți un răspuns', answeredAt: 'Răspuns', yes: 'Da', no: 'Nu', unclear: 'Nu știu', questions: { freeBreathing: 'Puteți respira fără dificultate?', chestPressure: 'Aveți durere sau presiune în piept?', aloneOnBoard: 'Călătoriți singur(ă) la bord?', needDoctor: 'Aveți nevoie de un medic la bord?', betterOrWorse: 'Vă simțiți mai rău acum?' } },
  },
  uk: {
    ui: { appSubtitle: 'Допомога у спілкуванні на борту', back: 'Назад', disclaimer: 'Лише допомога для спілкування та запису даних — не замінює медичний діагноз чи порядок дій у надзвичайних ситуаціях.', storageFull: 'Пам’ять пристрою заповнена: зміни зникнуть після закриття застосунку.', storageUnavailable: 'Локальне збереження недоступне: зміни зникнуть після закриття застосунку.', resetFailed: 'Не вдалося видалити дані. Перевірте пам’ять пристрою.', unknownAnswer: 'Відповідь недоступна' },
    intake: { title: 'Записати інформацію', skmelTab: 'Анкета', painTab: 'Біль', quickTab: 'Швидкі запитання', selectMultiple: 'Можна обрати кілька відповідей' },
    header: { showCrewLang: 'Показати мовою екіпажу', showPatientLang: 'Показати мовою пацієнта' },
    darkMode: { toggleLight: 'Увімкнути темний режим', toggleDark: 'Увімкнути світлий режим' },
    reset: { button: 'Видалити локальні дані', title: 'Видалити всю інформацію?', message: 'Усі локально збережені відповіді та вимірювання буде видалено назавжди.', confirm: 'Видалити все', cancel: 'Скасувати' },
    skmel: {
      s: { label: 'S · Симптоми', question: 'Які симптоми у вас зараз?', answers: ['Біль у грудях', 'Утруднене дихання', 'Запаморочення', 'Непритомність', 'Нудота', 'Блювання', 'Головний біль', 'Біль у животі', 'Підвищена температура', 'Кровотеча', 'Слабкість'] },
      k: { label: 'K · Хвороби (останні 6 тижнів)', question: 'Чи були у вас хвороби або операції за останні 6 тижнів?', answers: ['Хвороба серця', 'Хвороба легень', 'Діабет', 'Судоми / епілепсія', 'Інфекція / підвищена температура', 'Операція', 'Інша хвороба'] },
      a: { label: 'A · Алергії', question: 'Чи маєте ви алергію? На що?', answers: ['Ліки', 'Продукти харчування', 'Укуси комах', 'Латекс', 'Інша алергія', 'Невідомо'] },
      m: { label: 'M · Ліки', question: 'Які ліки ви приймаєте або приймали сьогодні?', answers: ['Постійні ліки', 'Ліки, прийняті сьогодні', 'Новий препарат', 'Знеболювальне', 'Інсулін', 'Препарат для розрідження крові', 'Інгалятор від астми', 'Невідомо'] },
      e: { label: 'E · Подія', question: 'Що сталося?', answers: ['Падіння', 'Травма', 'Почалося раптово', 'Почалося під час польоту', 'Почалося до польоту', 'Втрата свідомості', 'Судомний напад', 'Щось інше'] },
      l: { label: 'L · Остання їжа / напої / алкоголь', question: 'Коли ви востаннє їли або пили? Чи вживали алкоголь?', answers: ['Остання їжа менш ніж 2 години тому', 'Остання їжа 2–6 годин тому', 'Остання їжа понад 6 годин тому', 'Сьогодні ще не їв / не їла', 'Пив / пила воду', 'Пив / пила алкоголь', 'Невідомо'] },
    },
    pain: { title: 'Біль', prompt: 'Наскільки сильний ваш біль зараз (0–10)?', scaleLabel: 'Шкала болю', noPain: 'Болю немає', worstPain: 'Найсильніший біль, який можна уявити', bodyTitle: 'Де болить?', front: 'Спереду', back: 'Ззаду', selectedRegions: 'Позначені ділянки', noneSelected: 'Ділянки не позначено', regions: { head: 'Голова', chest: 'Груди', abdomen: 'Живіт', back: 'Спина', leftArm: 'Ліва рука', rightArm: 'Права рука', leftLeg: 'Ліва нога', rightLeg: 'Права нога' } },
    quickCheck: { title: 'Швидкі запитання', prompt: 'Термінові запитання — оберіть відповідь', answeredAt: 'Відповідь', yes: 'Так', no: 'Ні', unclear: 'Не знаю', questions: { freeBreathing: 'Чи можете ви вільно дихати?', chestPressure: 'Чи є у вас біль або тиск у грудях?', aloneOnBoard: 'Ви подорожуєте на борту самі?', needDoctor: 'Чи потрібен вам лікар на борту?', betterOrWorse: 'Чи стає вам зараз гірше?' } },
  },
  hr: {
    ui: { appSubtitle: 'Pomoć u komunikaciji u zrakoplovu', back: 'Natrag', disclaimer: 'Samo pomoć za komunikaciju i bilježenje – ne zamjenjuje liječničku dijagnozu ni postupke u hitnim slučajevima.', storageFull: 'Memorija uređaja je puna: promjene će nestati kada zatvorite aplikaciju.', storageUnavailable: 'Lokalno spremanje nije dostupno: promjene će nestati kada zatvorite aplikaciju.', resetFailed: 'Podatke nije moguće izbrisati. Provjerite memoriju uređaja.', unknownAnswer: 'Odgovor nije dostupan' },
    intake: { title: 'Zabilježite podatke', skmelTab: 'Upitnik', painTab: 'Bol', quickTab: 'Brza pitanja', selectMultiple: 'Moguće je odabrati više odgovora' },
    header: { showCrewLang: 'Prikaži na jeziku posade', showPatientLang: 'Prikaži na jeziku pacijenta' },
    darkMode: { toggleLight: 'Uključi tamni način rada', toggleDark: 'Uključi svijetli način rada' },
    reset: { button: 'Izbriši lokalne podatke', title: 'Izbrisati sve podatke?', message: 'Svi lokalno spremljeni odgovori i mjerenja trajno će se izbrisati.', confirm: 'Izbriši sve', cancel: 'Odustani' },
    skmel: {
      s: { label: 'S · Simptomi', question: 'Koje tegobe trenutačno imate?', answers: ['Bol u prsima', 'Otežano disanje', 'Vrtoglavica', 'Nesvjestica', 'Mučnina', 'Povraćanje', 'Glavobolja', 'Bol u trbuhu', 'Povišena temperatura', 'Krvarenje', 'Slabost'] },
      k: { label: 'K · Bolesti (posljednjih 6 tjedana)', question: 'Jeste li u posljednjih 6 tjedana bili bolesni ili operirani?', answers: ['Bolest srca', 'Bolest pluća', 'Dijabetes', 'Napadaji / epilepsija', 'Infekcija / temperatura', 'Operacija', 'Druga bolest'] },
      a: { label: 'A · Alergije', question: 'Imate li alergije? Na što?', answers: ['Lijekovi', 'Hrana', 'Ubodi insekata', 'Lateks', 'Druga alergija', 'Nije poznato'] },
      m: { label: 'M · Lijekovi', question: 'Koje lijekove uzimate ili ste danas uzeli?', answers: ['Redoviti lijekovi', 'Lijekovi uzeti danas', 'Novi lijek', 'Lijek protiv bolova', 'Inzulin', 'Lijek za razrjeđivanje krvi', 'Inhalator za astmu', 'Nije poznato'] },
      e: { label: 'E · Događaj', question: 'Što se dogodilo?', answers: ['Pad', 'Ozljeda', 'Počelo je iznenada', 'Počelo je tijekom leta', 'Počelo je prije leta', 'Gubitak svijesti', 'Napadaj', 'Nešto drugo'] },
      l: { label: 'L · Zadnji obrok / piće / alkohol', question: 'Kada ste zadnji put jeli ili pili? Jeste li pili alkohol?', answers: ['Zadnji obrok prije manje od 2 sata', 'Zadnji obrok prije 2–6 sati', 'Zadnji obrok prije više od 6 sati', 'Danas nije jeo / jela', 'Pio / pila vodu', 'Pio / pila alkohol', 'Nije poznato'] },
    },
    pain: { title: 'Bol', prompt: 'Koliko je jaka vaša bol sada (0–10)?', scaleLabel: 'Ljestvica boli', noPain: 'Bez boli', worstPain: 'Najjača zamisliva bol', bodyTitle: 'Gdje vas boli?', front: 'Prednja strana', back: 'Stražnja strana', selectedRegions: 'Označena mjesta', noneSelected: 'Nema označenih mjesta', regions: { head: 'Glava', chest: 'Prsa', abdomen: 'Trbuh', back: 'Leđa', leftArm: 'Lijeva ruka', rightArm: 'Desna ruka', leftLeg: 'Lijeva noga', rightLeg: 'Desna noga' } },
    quickCheck: { title: 'Brza pitanja', prompt: 'Hitna pitanja – odaberite odgovor', answeredAt: 'Odgovoreno', yes: 'Da', no: 'Ne', unclear: 'Ne znam', questions: { freeBreathing: 'Možete li slobodno disati?', chestPressure: 'Imate li bol ili pritisak u prsima?', aloneOnBoard: 'Putujete li sami?', needDoctor: 'Trebate li liječnika u zrakoplovu?', betterOrWorse: 'Pogoršava li vam se sada stanje?' } },
  },
  sr: {
    ui: { appSubtitle: 'Pomoć u komunikaciji u avionu', back: 'Nazad', disclaimer: 'Samo pomoć za komunikaciju i beleženje – ne zamenjuje lekarsku dijagnozu niti postupke u hitnim slučajevima.', storageFull: 'Memorija uređaja je puna: promene će nestati kada zatvorite aplikaciju.', storageUnavailable: 'Lokalno čuvanje nije dostupno: promene će nestati kada zatvorite aplikaciju.', resetFailed: 'Podaci ne mogu da se obrišu. Proverite memoriju uređaja.', unknownAnswer: 'Odgovor nije dostupan' },
    intake: { title: 'Zabeležite podatke', skmelTab: 'Upitnik', painTab: 'Bol', quickTab: 'Brza pitanja', selectMultiple: 'Možete izabrati više odgovora' },
    header: { showCrewLang: 'Prikaži na jeziku posade', showPatientLang: 'Prikaži na jeziku pacijenta' },
    darkMode: { toggleLight: 'Uključi tamni režim', toggleDark: 'Uključi svetli režim' },
    reset: { button: 'Obriši lokalne podatke', title: 'Obrisati sve podatke?', message: 'Svi lokalno sačuvani odgovori i merenja biće trajno obrisani.', confirm: 'Obriši sve', cancel: 'Otkaži' },
    skmel: {
      s: { label: 'S · Simptomi', question: 'Koje tegobe trenutno imate?', answers: ['Bol u grudima', 'Otežano disanje', 'Vrtoglavica', 'Nesvestica', 'Mučnina', 'Povraćanje', 'Glavobolja', 'Bol u stomaku', 'Povišena temperatura', 'Krvarenje', 'Slabost'] },
      k: { label: 'K · Bolesti (poslednjih 6 nedelja)', question: 'Da li ste u poslednjih 6 nedelja bili bolesni ili operisani?', answers: ['Bolest srca', 'Bolest pluća', 'Dijabetes', 'Napadi / epilepsija', 'Infekcija / temperatura', 'Operacija', 'Druga bolest'] },
      a: { label: 'A · Alergije', question: 'Imate li alergije? Na šta?', answers: ['Lekovi', 'Hrana', 'Ubodi insekata', 'Lateks', 'Druga alergija', 'Nije poznato'] },
      m: { label: 'M · Lekovi', question: 'Koje lekove uzimate ili ste danas uzeli?', answers: ['Redovni lekovi', 'Lekovi uzeti danas', 'Novi lek', 'Lek protiv bolova', 'Insulin', 'Lek za razređivanje krvi', 'Inhalator za astmu', 'Nije poznato'] },
      e: { label: 'E · Događaj', question: 'Šta se dogodilo?', answers: ['Pad', 'Povreda', 'Počelo je iznenada', 'Počelo je tokom leta', 'Počelo je pre leta', 'Gubitak svesti', 'Napad', 'Nešto drugo'] },
      l: { label: 'L · Poslednji obrok / piće / alkohol', question: 'Kada ste poslednji put jeli ili pili? Da li ste pili alkohol?', answers: ['Poslednji obrok pre manje od 2 sata', 'Poslednji obrok pre 2–6 sati', 'Poslednji obrok pre više od 6 sati', 'Danas nije jeo / jela', 'Pio / pila vodu', 'Pio / pila alkohol', 'Nije poznato'] },
    },
    pain: { title: 'Bol', prompt: 'Koliko je jak vaš bol sada (0–10)?', scaleLabel: 'Skala bola', noPain: 'Bez bola', worstPain: 'Najjači zamislivi bol', bodyTitle: 'Gde vas boli?', front: 'Prednja strana', back: 'Zadnja strana', selectedRegions: 'Označena mesta', noneSelected: 'Nema označenih mesta', regions: { head: 'Glava', chest: 'Grudi', abdomen: 'Stomak', back: 'Leđa', leftArm: 'Leva ruka', rightArm: 'Desna ruka', leftLeg: 'Leva noga', rightLeg: 'Desna noga' } },
    quickCheck: { title: 'Brza pitanja', prompt: 'Hitna pitanja – izaberite odgovor', answeredAt: 'Odgovoreno', yes: 'Da', no: 'Ne', unclear: 'Ne znam', questions: { freeBreathing: 'Možete li slobodno da dišete?', chestPressure: 'Imate li bol ili pritisak u grudima?', aloneOnBoard: 'Putujete li sami?', needDoctor: 'Da li vam je potreban lekar u avionu?', betterOrWorse: 'Da li vam se stanje sada pogoršava?' } },
  },
  bs: {
    ui: { appSubtitle: 'Pomoć u komunikaciji u avionu', back: 'Nazad', disclaimer: 'Samo pomoć za komunikaciju i bilježenje – ne zamjenjuje ljekarsku dijagnozu ni postupke u hitnim slučajevima.', storageFull: 'Memorija uređaja je puna: promjene će nestati kada zatvorite aplikaciju.', storageUnavailable: 'Lokalno spremanje nije dostupno: promjene će nestati kada zatvorite aplikaciju.', resetFailed: 'Podaci se ne mogu obrisati. Provjerite memoriju uređaja.', unknownAnswer: 'Odgovor nije dostupan' },
    intake: { title: 'Zabilježite podatke', skmelTab: 'Upitnik', painTab: 'Bol', quickTab: 'Brza pitanja', selectMultiple: 'Možete odabrati više odgovora' },
    header: { showCrewLang: 'Prikaži na jeziku posade', showPatientLang: 'Prikaži na jeziku pacijenta' },
    darkMode: { toggleLight: 'Uključi tamni način rada', toggleDark: 'Uključi svijetli način rada' },
    reset: { button: 'Obriši lokalne podatke', title: 'Obrisati sve podatke?', message: 'Svi lokalno spremljeni odgovori i mjerenja bit će trajno obrisani.', confirm: 'Obriši sve', cancel: 'Odustani' },
    skmel: {
      s: { label: 'S · Simptomi', question: 'Koje tegobe trenutno imate?', answers: ['Bol u prsima', 'Otežano disanje', 'Vrtoglavica', 'Nesvjestica', 'Mučnina', 'Povraćanje', 'Glavobolja', 'Bol u stomaku', 'Povišena temperatura', 'Krvarenje', 'Slabost'] },
      k: { label: 'K · Bolesti (posljednjih 6 sedmica)', question: 'Jeste li u posljednjih 6 sedmica bili bolesni ili operisani?', answers: ['Bolest srca', 'Bolest pluća', 'Dijabetes', 'Napadi / epilepsija', 'Infekcija / temperatura', 'Operacija', 'Druga bolest'] },
      a: { label: 'A · Alergije', question: 'Imate li alergije? Na šta?', answers: ['Lijekovi', 'Hrana', 'Ubodi insekata', 'Lateks', 'Druga alergija', 'Nije poznato'] },
      m: { label: 'M · Lijekovi', question: 'Koje lijekove uzimate ili ste danas uzeli?', answers: ['Redovni lijekovi', 'Lijekovi uzeti danas', 'Novi lijek', 'Lijek protiv bolova', 'Inzulin', 'Lijek za razrjeđivanje krvi', 'Inhalator za astmu', 'Nije poznato'] },
      e: { label: 'E · Događaj', question: 'Šta se dogodilo?', answers: ['Pad', 'Povreda', 'Počelo je iznenada', 'Počelo je tokom leta', 'Počelo je prije leta', 'Gubitak svijesti', 'Napad', 'Nešto drugo'] },
      l: { label: 'L · Posljednji obrok / piće / alkohol', question: 'Kada ste posljednji put jeli ili pili? Jeste li pili alkohol?', answers: ['Posljednji obrok prije manje od 2 sata', 'Posljednji obrok prije 2–6 sati', 'Posljednji obrok prije više od 6 sati', 'Danas nije jeo / jela', 'Pio / pila vodu', 'Pio / pila alkohol', 'Nije poznato'] },
    },
    pain: { title: 'Bol', prompt: 'Koliko je jaka vaša bol sada (0–10)?', scaleLabel: 'Skala boli', noPain: 'Bez boli', worstPain: 'Najjača zamisliva bol', bodyTitle: 'Gdje vas boli?', front: 'Prednja strana', back: 'Zadnja strana', selectedRegions: 'Označena mjesta', noneSelected: 'Nema označenih mjesta', regions: { head: 'Glava', chest: 'Prsa', abdomen: 'Stomak', back: 'Leđa', leftArm: 'Lijeva ruka', rightArm: 'Desna ruka', leftLeg: 'Lijeva noga', rightLeg: 'Desna noga' } },
    quickCheck: { title: 'Brza pitanja', prompt: 'Hitna pitanja – odaberite odgovor', answeredAt: 'Odgovoreno', yes: 'Da', no: 'Ne', unclear: 'Ne znam', questions: { freeBreathing: 'Možete li slobodno disati?', chestPressure: 'Imate li bol ili pritisak u prsima?', aloneOnBoard: 'Putujete li sami?', needDoctor: 'Treba li vam ljekar u avionu?', betterOrWorse: 'Pogoršava li vam se stanje sada?' } },
  },
  sl: {
    ui: { appSubtitle: 'Pomoč pri sporazumevanju na letalu', back: 'Nazaj', disclaimer: 'Samo pomoč pri sporazumevanju in beleženju – ne nadomešča zdravniške diagnoze ali nujnih postopkov.', storageFull: 'Pomnilnik naprave je poln: spremembe se bodo ob zaprtju aplikacije izgubile.', storageUnavailable: 'Lokalno shranjevanje ni na voljo: spremembe se bodo ob zaprtju aplikacije izgubile.', resetFailed: 'Podatkov ni mogoče izbrisati. Preverite pomnilnik naprave.', unknownAnswer: 'Odgovor ni na voljo' },
    intake: { title: 'Zabeležite podatke', skmelTab: 'Vprašalnik', painTab: 'Bolečina', quickTab: 'Hitra vprašanja', selectMultiple: 'Izberete lahko več odgovorov' },
    header: { showCrewLang: 'Prikaži v jeziku posadke', showPatientLang: 'Prikaži v jeziku pacienta' },
    darkMode: { toggleLight: 'Vklopi temni način', toggleDark: 'Vklopi svetli način' },
    reset: { button: 'Izbriši lokalne podatke', title: 'Izbrisati vse podatke?', message: 'Vsi lokalno shranjeni odgovori in meritve bodo trajno izbrisani.', confirm: 'Izbriši vse', cancel: 'Prekliči' },
    skmel: {
      s: { label: 'S · Simptomi', question: 'Kakšne težave imate zdaj?', answers: ['Bolečina v prsih', 'Težko dihanje', 'Omotica', 'Omedlevica', 'Slabost', 'Bruhanje', 'Glavobol', 'Bolečina v trebuhu', 'Vročina', 'Krvavitev', 'Šibkost'] },
      k: { label: 'K · Bolezni (zadnjih 6 tednov)', question: 'Ali ste bili v zadnjih 6 tednih bolni ali operirani?', answers: ['Srčna bolezen', 'Pljučna bolezen', 'Sladkorna bolezen', 'Krči / epilepsija', 'Okužba / vročina', 'Operacija', 'Druga bolezen'] },
      a: { label: 'A · Alergije', question: 'Ali imate alergije? Na kaj?', answers: ['Zdravila', 'Hrana', 'Piki žuželk', 'Lateks', 'Druga alergija', 'Ni znano'] },
      m: { label: 'M · Zdravila', question: 'Katera zdravila jemljete ali ste jih vzeli danes?', answers: ['Redna zdravila', 'Danes vzeta zdravila', 'Novo zdravilo', 'Protibolečinsko zdravilo', 'Inzulin', 'Zdravilo za redčenje krvi', 'Inhalator za astmo', 'Ni znano'] },
      e: { label: 'E · Dogodek', question: 'Kaj se je zgodilo?', answers: ['Padec', 'Poškodba', 'Začelo se je nenadoma', 'Začelo se je med letom', 'Začelo se je pred letom', 'Izguba zavesti', 'Krčeviti napad', 'Nekaj drugega'] },
      l: { label: 'L · Zadnji obrok / pijača / alkohol', question: 'Kdaj ste nazadnje jedli ali pili? Ste pili alkohol?', answers: ['Zadnji obrok pred manj kot 2 urama', 'Zadnji obrok pred 2–6 urami', 'Zadnji obrok pred več kot 6 urami', 'Danes še ni jedel / jedla', 'Pil / pila vodo', 'Pil / pila alkohol', 'Ni znano'] },
    },
    pain: { title: 'Bolečina', prompt: 'Kako močna je vaša bolečina zdaj (0–10)?', scaleLabel: 'Lestvica bolečine', noPain: 'Brez bolečine', worstPain: 'Najhujša možna bolečina', bodyTitle: 'Kje vas boli?', front: 'Spredaj', back: 'Zadaj', selectedRegions: 'Označena mesta', noneSelected: 'Ni označenih mest', regions: { head: 'Glava', chest: 'Prsi', abdomen: 'Trebuh', back: 'Hrbet', leftArm: 'Leva roka', rightArm: 'Desna roka', leftLeg: 'Leva noga', rightLeg: 'Desna noga' } },
    quickCheck: { title: 'Hitra vprašanja', prompt: 'Nujna vprašanja – izberite odgovor', answeredAt: 'Odgovorjeno', yes: 'Da', no: 'Ne', unclear: 'Ne vem', questions: { freeBreathing: 'Ali lahko prosto dihate?', chestPressure: 'Ali vas boli ali tišči v prsih?', aloneOnBoard: 'Ali potujete sami?', needDoctor: 'Ali potrebujete zdravnika na letalu?', betterOrWorse: 'Ali se vaše stanje zdaj slabša?' } },
  },
} satisfies Record<AdditionalPatientLang, PatientContent>
