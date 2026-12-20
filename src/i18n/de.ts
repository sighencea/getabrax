import legal from './legal/de';

export default {
  common: {
    brand: 'Abrax',
    example: 'Beispiel',
    exampleNote: 'Beispieldaten. Objekt, Mitarbeiter und Auftrag sind erfunden.',
    uiLanguageNote: 'Oberfläche auf Englisch, die deutsche Ansicht ist identisch aufgebaut.',
    imagePending: 'Produktansicht folgt. Die Beschreibung zeigt, was Sie hier sehen.',
    enlarge: 'Ansicht vergrößern',
    close: 'Schließen',
    learnMore: 'Mehr erfahren',
    skipToContent: 'Zum Inhalt springen',
    required: 'Pflichtfeld',
    requiredHint: '* Pflichtfelder',
  },
  cta: {
    primary: 'Auf die Warteliste setzen lassen',
    primaryShort: 'Auf die Warteliste',
    secondaryShowcase: 'Abrax in Aktion ansehen',
    demo: 'Demo anfragen',
  },
  meta: {
    home: {
      title: 'Abrax: Software für Hausmeister- und Gebäudedienste',
      description:
        'Einsätze im Büro planen, vor Ort mit Fotos dokumentieren, auch ohne Empfang. Abrax für Hausmeisterservice, Gebäudeservice und Winterdienst.',
    },
    feature: {
      title: '{{view}}: Abrax für Hausmeister- und Gebäudedienste',
    },
    pricing: {
      title: 'Preise (Entwurf): Abrax',
      description: 'Interner Entwurf der Abrax Abonnements.',
    },
    contact: {
      title: 'Kontakt und Demo anfragen: Abrax',
      description:
        'Stellen Sie uns Ihre Fragen zu Abrax oder fordern Sie eine Demo für Ihren Betrieb an.',
    },
    about: {
      title: 'Über Abrax',
      description: 'Warum es Abrax gibt und für wen wir es bauen.',
    },
    legal: {
      privacyPolicy: 'Datenschutzerklärung: Abrax',
      termsOfService: 'Nutzungsbedingungen: Abrax',
      cookiePolicy: 'Cookie-Richtlinie: Abrax',
      gdpr: 'DSGVO: Abrax',
      deleteAccount: 'Konto löschen: Abrax',
    },
  },
  nav: {
    features: 'Funktionen',
    howItWorks: "So funktioniert's",
    faq: 'FAQ',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    language: 'Sprache',
    mainNavigation: 'Hauptnavigation',
  },
  hero: {
    eyebrow: 'Software für Hausmeister- und Gebäudedienste',
    headline: 'Wer übernimmt welchen Auftrag? Was ist schon erledigt?',
    subheading:
      'Mit Abrax planen Sie Einsätze im Büro. Ihr Team dokumentiert die Arbeit direkt vor Ort mit Fotos und Notizen, auch ohne Empfang.',
    note: 'Aktuell in einer geschlossenen Testphase mit ausgewählten Betrieben.',
    imageAlt:
      'Abrax Webansicht mit den heutigen Aufträgen, ihrem Status und den zuständigen Mitarbeitern',
  },
  story: {
    headline: 'Der Auftrag steht im Kalender. Das Foto ist im Chat. Und wer hat den Schlüssel?',
    paragraphs: [
      'Abrax ist aus einem konkreten Fall entstanden: Ein Hausmeisterbetrieb arbeitete mit sieben verschiedenen Tools, für einmalige Aufträge, wiederkehrende Aufgaben, Checklisten, Zeiterfassung, Mülltonnen, Personalverwaltung und die Abstimmung im Winterdienst. Keines davon wusste vom anderen.',
      'Wer im Büro plant, braucht den Überblick. Wer vor Ort arbeitet, braucht den Auftrag auf dem Telefon und will die Arbeit mit zwei Fotos abschließen. Abrax verbindet beides in einem Werkzeug, das wir 2026 im laufenden Betrieb getestet haben.',
    ],
    signature: 'Radu Sighencea, Mitgründer von Abrax',
  },
  showcase: {
    eyebrow: 'Das Produkt',
    headline: 'Sehen Sie Abrax an den Fragen, die Sie täglich stellen',
    intro:
      'Jede Ansicht beantwortet eine Frage aus dem Arbeitsalltag. Wählen Sie eine aus, vergrößern Sie die Ansicht oder teilen Sie den direkten Link.',
    tabsLabel: 'Produktansichten',
    moreViews: 'Weitere Ansichten',
    whatYouSee: 'Was Sie hier sehen',
    shareLink: 'Direktlink zu dieser Ansicht',
    linkCopied: 'Link kopiert',
    views: {
      dashboard: {
        tab: 'Dashboard',
        question: 'Was ist heute noch offen?',
        explanation:
          'Das Dashboard zeigt die Aufträge des Tages über alle Objekte hinweg: was erledigt ist, was überfällig ist und wer gerade woran arbeitet.',
        caption: 'Webansicht: heutige Aufträge mit Status und Zuständigkeit.',
        alt: 'Abrax Dashboard mit den Aufträgen des Tages, Status und zuständigen Mitarbeitern',
        points: [
          'Offene und überfällige Aufträge auf einen Blick',
          'Status jedes Auftrags mit zuständigem Mitarbeiter',
          'Hinweise auf abwesende Mitarbeiter und ihre Vertretung',
        ],
      },
      planning: {
        tab: 'Einsatzplanung',
        question: 'Wer übernimmt die nächste Kontrolle?',
        explanation:
          'Wiederkehrende Kontrollen und einmalige Aufträge weisen Sie im Büro einem Mitarbeiter und einem Objekt zu. Der Mitarbeiter sieht den Einsatz in seinem Tagesplan auf dem Telefon.',
        caption: 'Webansicht: Zuweisung einer wiederkehrenden Kontrolle.',
        alt: 'Abrax Formular zur Zuweisung einer wiederkehrenden Aufgabe an einen Mitarbeiter',
        points: [
          'Wiederkehrende Aufgaben mit festem oder individuellem Rhythmus',
          'Einmalige Sonderaufträge mit Fälligkeit und Priorität',
          'Tagesplan je Mitarbeiter mit Aufträgen, Mülltonnen und Winterdienst',
        ],
      },
      winter: {
        tab: 'Winterdienst',
        question: 'Wann wurde der Gehweg zuletzt geräumt?',
        explanation:
          'Jeder Winterdienst-Einsatz wird mit Uhrzeit, Streumittelmenge und Fotos vor und nach der Arbeit festgehalten. So haben Sie den Nachweis, wenn jemand nachfragt.',
        caption: 'Webansicht: abgeschlossener Winterdienst-Einsatz mit Zeitpunkt, Streumittelmenge und Foto.',
        alt: 'Abrax Winterdienst-Einsatz mit Zeitstempel, Streumittel in Kilogramm und Fotos',
        points: [
          'Einsätze je Objekt mit Datum und Uhrzeit',
          'Streumittel in Kilogramm und Fotos vor und nach dem Einsatz',
          'Winterbericht als PDF für den Auftraggeber',
        ],
      },
      keys: {
        tab: 'Schlüssel',
        question: 'Wer hat den Schlüssel?',
        explanation:
          'Montagmorgen, 7:30 Uhr. Ihr Mitarbeiter steht vor verschlossener Tür. In Abrax sehen Sie, wer den Schlüssel zuletzt übernommen hat und wann er zurückgegeben wurde. Übergaben laufen in der App per NFC.',
        caption: 'Mobile Ansicht: Schlüssel mit Übernahme- und Rückgabeverlauf.',
        alt: 'Abrax App mit einem Schlüssel, dem Verlauf der Übernahmen und Rückgaben',
        points: [
          'Schlüssel je Objekt mit NFC-Tag registrieren',
          'Übernahme, Rückgabe und Weitergabe in der App mit Verlauf',
          'Verlauf im Büro einsehbar',
        ],
      },
      mobile: {
        tab: 'Vor Ort, offline',
        question: 'Was passiert im Keller ohne Empfang?',
        explanation:
          'Die App lädt die Aufträge, solange Empfang besteht. Im Keller schließt Ihr Mitarbeiter den Auftrag trotzdem ab, mit Fotos und Notizen. Sobald das Telefon wieder online ist, überträgt die App alles. Erst dann sieht das Büro die Fertigmeldung.',
        caption: 'Mobile Ansicht: Auftrag im Offline-Modus mit ausstehender Synchronisierung.',
        alt: 'Abrax App im Offline-Modus mit einem Auftrag und dem Hinweis auf ausstehende Änderungen',
        points: [
          'Aufträge, Tagesplan und Objekte sind offline verfügbar, wenn sie vorher geladen wurden',
          'Abschlüsse, Fotos und Zählerstände werden auf dem Gerät gespeichert',
          'Die App zeigt, wie viele Änderungen noch übertragen werden',
        ],
      },
      report: {
        tab: 'Nachweis',
        question: 'Was kann ich dem Auftraggeber schicken?',
        explanation:
          'Aus den dokumentierten Einsätzen erstellt Abrax einen Bericht als PDF: Objektbericht, Winterbericht oder Leistungsnachweis mit Fotos. Fotos im PDF sind über einen Zugangscode geschützt.',
        caption: 'Von Abrax erzeugter Winterbericht als PDF, mit Beispieldaten.',
        alt: 'Von Abrax erzeugter PDF-Bericht mit erledigten Aufträgen und Fotos',
        points: [
          'Objektbericht, Winterbericht und Leistungsnachweis als PDF',
          'Fotos mit Zeitstempel, geschützt über Zugangscode',
          'Versand per E-Mail direkt aus Abrax',
        ],
      },
      property: {
        tab: 'Objekt',
        question: 'Was wurde an diesem Objekt zuletzt erledigt?',
        explanation:
          'Die Objektakte bündelt alles zu einer Liegenschaft: offene und erledigte Aufträge, Kontakte, Dokumente, Zähler, Mängel, Mülltonnen und Fotos.',
        caption: 'Webansicht: Objektakte, Reiter Arbeit mit den Aufträgen am Objekt.',
        alt: 'Abrax Objektakte mit Reitern für Aufträge, Dokumente, Zähler und Mängel',
        points: [
          'Verlauf aller Aufträge am Objekt',
          'Kontakte, Notizen und Dokumente am Objekt',
          'Zähler, Mängel, Mülltonnen und Schlüssel am Objekt',
        ],
      },
      waste: {
        tab: 'Mülltonnen',
        question: 'Welche Tonnen müssen morgen raus?',
        explanation:
          'Abrax kennt den Abfuhrkalender jedes Objekts und erzeugt daraus die Aufgaben zum Rausstellen und Zurückholen. Verpasste Termine werden gemeldet.',
        caption: 'Webansicht: Abfuhrkalender mit den Terminen des gewählten Tages.',
        alt: 'Abrax Mülltonnen-Kalender mit Abfuhrterminen und zugehörigen Aufgaben',
        points: [
          'Abfuhrkalender je Objekt und Tonnenart',
          'Aufgaben zum Rausstellen und Zurückholen im Tagesplan',
          'Hinweis bei verpassten Terminen',
        ],
      },
      meters: {
        tab: 'Zählerstände',
        question: 'Wo finde ich den letzten Zählerstand?',
        explanation:
          'Zählerstände werden am Objekt erfasst, mit Wert, Datum und Foto. Der Verlauf bleibt am Zähler, auch offline erfasste Werte landen dort nach der Synchronisierung.',
        caption: 'Webansicht: Zähler am Objekt mit dem letzten erfassten Stand.',
        alt: 'Abrax Zählerübersicht mit erfassten Ständen, Datum und Foto',
        points: [
          'Zähler je Objekt mit Typ und Nummer',
          'Stand mit Datum und Foto, auch offline erfassbar',
          'Verlauf für den Auftraggeber im Portal und im Bericht',
        ],
      },
      fault: {
        tab: 'Schadensmeldung',
        question: 'Wie meldet ein Mieter einen Schaden?',
        explanation:
          'Ein QR-Code am Objekt führt zu einem Meldeformular ohne Anmeldung. Die Meldung erscheint bei Ihnen als Mangel am Objekt und wird zum Auftrag für Ihr Team oder weitergeleitet.',
        caption: 'Meldeformular im Browser, geöffnet über den QR-Code am Objekt.',
        alt: 'Abrax Formular zur Schadensmeldung, geöffnet über den QR-Code am Objekt',
        points: [
          'QR-Aushang je Objekt zum Ausdrucken',
          'Meldung ohne Anmeldung, mit Foto',
          'Mangel wird zum Auftrag oder weitergeleitet',
        ],
      },
    },
  },
  walkthrough: {
    eyebrow: "So funktioniert's",
    headline: 'Ein Auftrag von der Planung bis zum Nachweis',
    intro:
      'Ein Winterdienst-Einsatz an der Wohnanlage Lindenhof, von der Zuweisung im Büro bis zum Nachweis für den Auftraggeber.',
    steps: [
      {
        title: 'Im Büro planen',
        text: 'Montag, 6:10 Uhr. Die Disposition legt den Einsatz "Gehweg räumen und streuen" für die Wohnanlage Lindenhof an und weist ihn Thomas Berger zu. Der Einsatz erscheint sofort in seinem Tagesplan.',
        alt: 'Abrax Webansicht: Einsatz für die Wohnanlage Lindenhof wird Thomas Berger zugewiesen',
      },
      {
        title: 'Vor Ort dokumentieren',
        text: 'Thomas öffnet den Einsatz in der App, trägt die Streumittelmenge ein und macht ein Foto vor und eines nach der Arbeit. Im Hinterhof hat er keinen Empfang: Die App speichert alles auf dem Telefon und überträgt es, sobald er wieder online ist.',
        alt: 'Abrax App: Winterdienst-Einsatz mit Streumittel und Fotos, offline gespeichert',
      },
      {
        title: 'Nachweis aufrufen',
        text: 'Im Büro steht der Einsatz nach der Übertragung auf erledigt, mit Uhrzeit, Streumittel und Fotos. Fragt der Auftraggeber drei Wochen später nach, schicken Sie den Winterbericht als PDF.',
        alt: 'Abrax Webansicht: erledigter Einsatz mit Fotos und Winterbericht als PDF',
      },
    ],
    offlineNote:
      'Offline heißt: Die App muss die Aufträge geladen haben, solange Empfang besteht. Während das Telefon offline ist, sieht das Büro noch keine Änderungen. Neue Objekte anlegen geht nur online.',
  },
  useCases: {
    eyebrow: 'Spezialisierte Abläufe',
    headline: 'Für die Aufgaben, die andere Werkzeuge nicht kennen',
    items: [
      {
        title: 'Winterdienst',
        text: 'Einsätze mit Uhrzeit, Streumittel und Fotos. Winterbericht als PDF.',
        link: 'Winterdienst ansehen',
      },
      {
        title: 'Schlüsselübergabe',
        text: 'Übernahme und Rückgabe per NFC in der App, mit Verlauf.',
        link: 'Schlüsselverwaltung ansehen',
      },
      {
        title: 'Mülltonnen',
        text: 'Abfuhrkalender je Objekt, Aufgaben zum Rausstellen und Zurückholen.',
        link: 'Mülltonnen ansehen',
      },
      {
        title: 'Schadensmeldung per QR',
        text: 'Mieter melden Schäden ohne Anmeldung. Die Meldung wird zum Auftrag.',
        link: 'Schadensmeldung ansehen',
      },
    ],
    alsoTitle: 'Außerdem in Abrax',
    also: [
      'Zeiterfassung mit Monatsabschluss',
      'Zählerstände',
      'Kunden- und Mieterportal',
      'Abwesenheiten und Vertretungen',
      'Dokumente am Objekt',
      'Deutsch und Englisch',
    ],
  },
  faq: {
    headline: 'Häufige Fragen',
    items: [
      {
        q: 'Was passiert, wenn ich mich auf die Warteliste setzen lasse?',
        a: 'Wir führen Abrax derzeit mit einer geschlossenen Gruppe von Betrieben ein. Sie hinterlassen Name und E-Mail-Adresse, wir melden uns per E-Mail, sobald wir die nächste Gruppe einladen. Es entstehen keine Kosten und keine Verpflichtung.',
      },
      {
        q: 'Funktioniert Abrax ohne Empfang?',
        a: 'Die App für Ihr Team ja, mit einer Bedingung: Aufträge, Tagesplan und Objekte müssen geladen sein, solange Empfang besteht. Danach lassen sich Aufträge abschließen, Fotos aufnehmen, Zählerstände und Winterdienst-Einsätze erfassen. Die App speichert alles auf dem Gerät und überträgt es, sobald sie wieder online ist. Das Büro sieht die Änderungen erst nach dieser Übertragung. Die Webansicht im Büro braucht eine Internetverbindung.',
      },
      {
        q: 'Welche Geräte braucht mein Team?',
        a: 'Ihr Team arbeitet mit der Abrax App für Android und iOS. In der Testphase erhalten Sie den Zugang zur App von uns. Das Büro nutzt Abrax im Browser, ohne Installation. Für die Schlüsselübergabe per NFC braucht das Telefon einen NFC-Chip, wie ihn die meisten aktuellen Geräte haben.',
      },
      {
        q: 'Wie kommen meine Objekte und Mitarbeiter in Abrax?',
        a: 'Objekte legen Sie mit Adresse und Kontakten an. Mitarbeiter laden Sie per E-Mail ein; sie richten ihr Passwort selbst ein. Wiederkehrende Aufgaben lassen sich gesammelt importieren. In der Testphase begleiten wir die Einrichtung persönlich.',
      },
      {
        q: 'Was bekommt mein Auftraggeber zu sehen?',
        a: 'Auf Wunsch erhält Ihr Auftraggeber einen Zugang zum Kundenportal im Browser und sieht dort die Aufträge, Fotos und Dokumente seiner Objekte. Unabhängig davon erstellen Sie Objektbericht, Winterbericht oder Leistungsnachweis als PDF und senden ihn per E-Mail.',
      },
      {
        q: 'Kann ich Abrax nur für den Winterdienst oder nur für Mülltonnen nutzen?',
        a: 'Ja. Winterdienst, Mülltonnen, Schlüssel, Zähler und Zeiterfassung sind eigene Bereiche. Sie nutzen die, die zu Ihrem Betrieb passen.',
      },
      {
        q: 'In welchen Sprachen gibt es Abrax?',
        a: 'Deutsch und Englisch. Jeder Nutzer wählt seine Sprache selbst, auch E-Mails und Benachrichtigungen kommen in dieser Sprache.',
      },
      {
        q: 'Was kostet Abrax?',
        a: 'In der Testphase ist die Nutzung kostenlos. Die Preise veröffentlichen wir zum öffentlichen Start. Wenn Sie vorher eine Einschätzung für Ihren Betrieb brauchen, fragen Sie uns über das Kontaktformular.',
      },
      {
        q: 'Was passiert mit meinen Daten?',
        a: 'Jeder Nutzer kann seine Daten selbst exportieren und sein Konto selbst löschen. Welche Daten wir verarbeiten und warum, steht in der Datenschutzerklärung.',
      },
    ],
  },
  closing: {
    headline: 'Lernen Sie Abrax in der Testphase kennen',
    text: 'Tragen Sie sich ein, wir melden uns per E-Mail, sobald wir die nächste Gruppe von Betrieben einladen. Oder fragen Sie eine Demo an und wir zeigen Ihnen Abrax an Ihren eigenen Abläufen.',
    orDemo: 'Lieber direkt sprechen?',
  },
  waitlist: {
    title: 'Auf die Warteliste',
    subtitle: 'Wir laden Betriebe in Gruppen ein und melden uns per E-Mail.',
    form: {
      name: 'Ihr Name',
      namePlaceholder: 'Vor- und Nachname',
      email: 'E-Mail-Adresse',
      emailPlaceholder: 'name@firma.de',
      platform: 'Welche Geräte nutzt Ihr Team?',
      platforms: {
        android: 'Android',
        ios: 'iOS',
        web: 'Browser',
      },
      submit: 'Eintragen',
      sending: 'Wird gesendet',
      privacy: 'Wir verwenden Ihre Angaben nur, um Sie zur Testphase einzuladen. Details in der Datenschutzerklärung.',
    },
    successTitle: 'Sie stehen auf der Liste',
    successMessage:
      'Vielen Dank. Wir melden uns per E-Mail, sobald wir die nächste Gruppe von Betrieben einladen.',
    gotIt: 'Verstanden',
    errors: {
      nameMin: 'Bitte geben Sie Ihren Namen ein',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
      captchaRequired: 'Bitte schließen Sie die Verifizierung ab',
      emailExists: 'Diese E-Mail-Adresse steht bereits auf der Liste',
      platformRequired: 'Bitte wählen Sie mindestens eine Option',
      generic: 'Das hat nicht geklappt. Bitte versuchen Sie es erneut.',
    },
  },
  contact: {
    title: 'Kontakt und Demo',
    intro:
      'Sie möchten Abrax an Ihren eigenen Abläufen sehen oder haben eine Frage? Schreiben Sie uns, wir antworten per E-Mail oder rufen zurück.',
    demoTitle: 'So läuft eine Demo ab',
    demoText:
      'Sie beschreiben kurz Ihren Betrieb, wir zeigen Ihnen Abrax in einem Videogespräch von etwa 30 Minuten an Beispielen aus Ihrem Alltag. Im Anschluss entscheiden Sie, ob Sie an der Testphase teilnehmen möchten.',
    directTitle: 'Direkter Kontakt',
    form: {
      name: 'Name',
      company: 'Firma',
      email: 'E-Mail',
      phone: 'Telefon',
      topic: 'Anliegen',
      topics: {
        demo: 'Demo anfragen',
        question: 'Frage zu Abrax',
        pricing: 'Frage zu Preisen',
        other: 'Sonstiges',
      },
      message: 'Nachricht',
      messagePlaceholderDemo:
        'Zum Beispiel: Art des Betriebs, Anzahl Mitarbeiter und Objekte, welche Abläufe Sie sehen möchten.',
      messagePlaceholder: 'Ihre Frage oder Ihr Anliegen.',
      consent:
        'Mit dem Absenden werden Ihre Angaben zur Bearbeitung Ihrer Anfrage per E-Mail an uns übermittelt. Details finden Sie in der Datenschutzerklärung.',
      submit: 'Anfrage senden',
      sending: 'Wird gesendet',
    },
    errors: {
      nameRequired: 'Bitte geben Sie Ihren Namen ein',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
      messageRequired: 'Bitte beschreiben Sie kurz Ihr Anliegen',
      sendFailed:
        'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an {{email}}.',
      unavailable: 'Das Formular ist derzeit nicht verfügbar. Schreiben Sie uns direkt an {{email}}.',
    },
    success: {
      title: 'Anfrage erhalten',
      text: 'Vielen Dank. Wir melden uns in der Regel innerhalb von zwei Werktagen per E-Mail.',
      again: 'Weitere Anfrage senden',
    },
  },
  pricing: {
    draftBadge: 'Interner Entwurf',
    draftNote:
      'Diese Seite ist nicht verlinkt und nicht für Suchmaschinen freigegeben. Preise, Zuordnung der Funktionen und Konditionen sind noch nicht beschlossen.',
    headline: 'Ihr Unternehmen wächst. Ihr Abopreis muss es nicht.',
    subheadline:
      'Mehr Mitarbeiter. Mehr Kunden. Mehr Objekte. Ihr Abopreis bleibt gleich, solange Sie keine zusätzlichen Funktionen benötigen.',
    principles: [
      'Unbegrenzt viele Mitarbeiter',
      'Unbegrenzt viele Objekte',
      'Unbegrenzt viele Kunden',
      'Sie zahlen für Funktionen, nicht für Köpfe',
    ],
    perMonth: 'pro Monat',
    taxNote: 'Alle Preise netto zzgl. gesetzlicher Umsatzsteuer, pro Betrieb.',
    billingNote: 'Monatlich kündbar. Jahreszahlung und Rabatte sind noch offen.',
    plans: {
      clarity: {
        name: 'Abrax Clarity',
        headline: 'Aufträge im Blick.',
        tagline: 'Für mehr Ordnung im Arbeitsalltag.',
        description:
          'Sie wissen jeden Morgen, was ansteht, was überfällig ist und was Ihre Aufmerksamkeit braucht.',
        audience: 'Für den Inhaber, der den Überblick zurück will.',
      },
      flow: {
        name: 'Abrax Flow',
        headline: 'Team im Takt.',
        tagline: 'Für reibungslose Zusammenarbeit.',
        description:
          'Ihr Team weiß, wohin es muss, was zu tun ist und wann. Sie telefonieren weniger hinterher.',
        audience: 'Für das wachsende Team mit Auftraggebern, die Nachweise erwarten.',
      },
      control: {
        name: 'Abrax Control',
        headline: 'Betrieb im Griff.',
        tagline: 'Für volle Kontrolle über Ihren Betrieb.',
        description:
          'Ein Kunde fragt nach einem Einsatz von vor drei Wochen. Sie haben Zeiten, Fotos und Nachweis in Sekunden vor sich.',
        audience: 'Für den etablierten Betrieb mit Zeiterfassung, Lohnabrechnung und Winterdienst.',
      },
    },
    recommended: 'Meistgewählt (Annahme)',
    includesPrevious: 'Alles aus {{plan}}, plus:',
    highlights: {
      clarity: [
        'Objekte, Aufträge und wiederkehrende Aufgaben',
        'Tagesplan und Kalender',
        'App mit Offline-Modus, Fotos und Notizen',
        'Mitarbeiterverwaltung und Einladungen',
      ],
      flow: [
        'Push-Benachrichtigungen',
        'Schadensmeldung per QR und Mängelverwaltung',
        'Zählerstände und PDF-Berichte',
        'Kunden- und Mieterportal',
        'Mülltonnen inklusive',
        'Abwesenheiten und Vertretungen',
      ],
      control: [
        'Winterdienst und NFC-Schlüssel inklusive',
        'Zeiterfassung mit Monatsabschluss',
        'Berichte für die Lohnabrechnung',
        'Abrechnung abrechenbarer Aufträge',
        'Vertrauliche Aufgaben, geschützte PDFs, Audit-Log',
      ],
    },
    comparison: {
      headline: 'Alle Funktionen im Vergleich',
      feature: 'Funktion',
      included: 'Enthalten',
      notIncluded: 'Nicht enthalten',
      addon: 'Als Modul',
    },
    groups: {
      core: 'Grundlagen',
      coordination: 'Zusammenarbeit',
      control: 'Kontrolle und Nachweis',
    },
    features: {
      properties: 'Objekte mit Kontakten, Dokumenten und Notizen',
      tasks: 'Aufträge und Sonderaufträge',
      recurring: 'Wiederkehrende Aufgaben, auch mit individuellem Rhythmus',
      calendar: 'Kalender',
      dailyPlan: 'Tagesplan je Mitarbeiter',
      staff: 'Mitarbeiterverwaltung und Einladungen',
      mobileOffline: 'App mit Offline-Modus',
      photosNotes: 'Fotos und Notizen am Auftrag',
      comments: 'Kommentare und Verschieben von Aufträgen',
      languages: 'Deutsch und Englisch',
      twoFactor: 'Zwei-Faktor-Anmeldung',
      push: 'Push-Benachrichtigungen',
      qrFaults: 'Schadensmeldung per QR und Mängelverwaltung',
      meters: 'Zählerstände',
      pdfReports: 'PDF-Berichte (Objekt, Winter, Leistungsnachweis)',
      clientPortal: 'Kundenportal',
      tenantPortal: 'Mieterportal',
      absences: 'Abwesenheiten und Vertretungen',
      serviceCategories: 'Leistungsbereiche je Mitarbeiter',
      assets: 'Inventar mit QR-Kennzeichnung',
      waste: 'Mülltonnen',
      winter: 'Winterdienst',
      keys: 'NFC-Schlüsselverwaltung',
      timeTracking: 'Zeiterfassung mit Monatsabschluss',
      payrollReports: 'Berichte für die Lohnabrechnung',
      billing: 'Abrechnung abrechenbarer Aufträge',
      confidentialTasks: 'Vertrauliche Aufgaben',
      pdfSecurity: 'Passwortgeschützte PDFs',
      teamLead: 'Teamleiter-Rolle',
      auditLog: 'Audit-Log',
    },
    addons: {
      headline: 'Module zum Hinzubuchen',
      intro:
        'Ein kleiner Betrieb bucht nur, was er braucht. Jedes Modul kostet auf jedem Abo gleich viel; wo es enthalten ist, entfällt der Aufpreis.',
      availableOn: 'Buchbar auf',
      includedIn: 'Enthalten in',
      names: {
        winter: 'Winterdienst',
        keys: 'NFC-Schlüsselverwaltung',
        waste: 'Mülltonnen',
      },
    },
    scenarios: {
      headline: 'Rechenbeispiele',
      items: [
        {
          title: 'Gartenbaubetrieb mit Winterdienst',
          lines: ['Abrax Clarity 49 €', 'Modul Winterdienst 29 €'],
          total: '78 € pro Monat',
        },
        {
          title: 'Kleiner Hausmeisterservice',
          lines: ['Abrax Clarity 49 €', 'Modul Mülltonnen 19 €', 'Modul Winterdienst 29 €'],
          total: '97 € pro Monat',
        },
        {
          title: 'Gebäudeservice mit Auftraggebern',
          lines: ['Abrax Flow 99 €', 'Modul Winterdienst 29 €'],
          total: '128 € pro Monat',
        },
      ],
    },
    open: {
      headline: 'Noch zu entscheiden',
      items: [
        'Zuordnung der Funktionen zu den drei Abos (dieser Entwurf folgt der Aufteilung vom 31. März 2026, ergänzt um die seitdem hinzugekommenen Funktionen)',
        'Testphase nach dem öffentlichen Start: Dauer und Umfang (im Gespräch: 10 Tage mit vollem Control-Umfang)',
        'Jahreszahlung und Rabatt für Gründungspartner',
        'Fair-Use-Regel für Speicherplatz bei sehr vielen Fotos und Dokumenten',
        'Netto- oder Bruttopreise auf der öffentlichen Seite',
      ],
    },
    cta: 'Preise sind noch nicht veröffentlicht. Fragen beantworten wir über das Kontaktformular.',
  },
  about: {
    title: 'Über Abrax',
    lead: 'Abrax ist Software für Hausmeister- und Gebäudedienste: Einsätze im Büro planen, vor Ort dokumentieren, Nachweise liefern.',
    whyTitle: 'Warum es Abrax gibt',
    whoTitle: 'Für wen wir bauen',
    who: 'Für Betriebe mit etwa 5 bis 50 Mitarbeitern: Hausmeisterservice, Gebäudeservice, Winterdienst, Reinigung, Grünpflege und Hausverwaltungen mit eigenem Team. Für die Person, die 30 Aufträge auf mehrere Objekte verteilt, und für die Person, die mit dem Telefon im Keller steht.',
    whoSignature: 'Nexhmedin Balija, Mitgründer von Abrax',
    statusTitle: 'Wo wir stehen',
    status:
      'Abrax wurde 2026 ausgiebig im laufenden Betrieb getestet. Jetzt führen wir es mit einer geschlossenen Gruppe von Betrieben ein, bevor es öffentlich verfügbar wird.',
  },
  footer: {
    description:
      'Software für Hausmeister- und Gebäudedienste. Einsätze planen, vor Ort dokumentieren, Nachweise liefern.',
    product: 'Produkt',
    company: 'Unternehmen',
    legal: 'Rechtliches',
    links: {
      features: 'Funktionen',
      howItWorks: "So funktioniert's",
      faq: 'Häufige Fragen',
      pricing: 'Preise (Entwurf)',
      about: 'Über Abrax',
      contact: 'Kontakt und Demo',
      privacyPolicy: 'Datenschutzerklärung',
      termsOfService: 'Nutzungsbedingungen',
      cookiePolicy: 'Cookie-Richtlinie',
      gdpr: 'DSGVO',
      deleteAccount: 'Konto löschen',
    },
    copyright: '© {{year}} Abrax. Alle Rechte vorbehalten.',
  },
  languageSwitcher: {
    label: 'Sprache wählen',
    de: 'Deutsch',
    en: 'English',
    deShort: 'DE',
    enShort: 'EN',
  },
  pages: {
    ...legal,
  },
};
