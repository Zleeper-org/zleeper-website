import type { HomeCopy } from '../home/copy';
import type { SiteCopy } from './en';
import type { TranslationExtra } from './extras';

export const home: HomeCopy = {
  hero: {
    tag: 'Channel Manager + Rezeption',
    s1: 'Reservierungen über',
    s2: '300+ Kanäle?',
    s3: 'Ein Kalender',
    s4: 'hält alles synchron.',
    sub: 'Zleeper verbindet Ihre Unterkunft mit Booking.com, Agoda, Airbnb, Expedia, Traveloka und Hunderten weiteren. Kommt auf einem Kanal eine Reservierung rein, sind alle anderen Kanäle in Sekunden aktualisiert.',
    trial: 'Kostenlos starten',
    demo: 'Live-Demo ansehen',
    noCard: 'Keine Kreditkarte nötig · In unter 10 Minuten eingerichtet',
    hubTitle: 'Zleeper-Kalender',
    live: 'Live',
    newRes: 'Neue Reservierung',
    synced: 'Verfügbarkeit an {n} Kanäle gesendet',
    tapHint: 'Tippen Sie auf einen Kanal, um eine Testreservierung zu senden',
    rooms: ['Deluxe', 'Superior', 'Familie', 'Villa'],
    nights: '{n} Nächte',
    night: '1 Nacht',
    oneLess: '−1 Zimmer',
    ok: 'synchron',
    proof: ['2.500+ Unterkünfte', '4,9/5 bei Capterra & G2', 'Kostenlose Einrichtung & Datenübernahme'],
  },
  ticker: 'Verbunden mit',
  features: {
    k1: 'Rezeptionsarbeit,',
    k2: 'erledigt.',
    sub: 'Preise, Reservierungen, Direktverkauf und Berichte an einem Ort. Probieren Sie es gleich hier aus.',
    rate: {
      tag: 'Preismanager',
      title: 'Preis einmal ändern, fertig',
      desc: 'Legen Sie Ihren Grundpreis fest, und Zleeper schickt jedem Kanal den richtigen Preis, mit Ihrem Aufschlag pro Kanal.',
      base: 'Grundpreis',
      direct: 'Ihre Website',
      tonight: 'pro Nacht',
    },
    cal: {
      tag: 'Rezeption',
      title: 'Alle Reservierungen, ein Kalender',
      desc: 'Laufkundschaft, OTA-Gäste und Direktgäste nebeneinander. Klicken Sie auf eine freie Nacht, um Laufkundschaft einzutragen, oder auf einen Gast, um ihn einzuchecken.',
      walkIn: 'Laufkunde',
      inHouse: 'Im Haus',
      arriving: 'Anreise',
      days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    },
    direct: {
      tag: 'Buchungsmaschine',
      title: 'Behalten Sie die Provision',
      desc: 'Gäste, die auf Ihrer eigenen Website reservieren, zahlen direkt an Sie. Keine 15–20 % für eine OTA.',
      nights: 'Nächte',
      rate: 'Preis pro Nacht',
      viaOta: 'Über eine OTA (18 %)',
      viaDirect: 'Auf Ihrer Website',
      keep: 'Sie behalten {x} mehr',
    },
    reports: {
      tag: 'Berichte',
      title: 'Sehen, welcher Kanal sich lohnt',
      desc: 'Umsatz, Übernachtungen und Durchschnittspreis pro Kanal, laufend aktualisiert.',
      tabs: ['Umsatz', 'Übernachtungen', 'Ø-Preis'],
    },
  },
  night: {
    k1: 'Zleeper übernimmt',
    k2: 'die Nachtschicht.',
    sub: 'Reservierungen hören nicht um 18 Uhr auf. Während Sie schlafen, nimmt Zleeper sie an, sperrt das Zimmer überall sonst und hat die Gästeliste vor dem Frühstück fertig.',
    drag: 'Ziehen Sie durch die Nacht',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Reservierung · Deluxe, 2 Nächte', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Stornierung · Zimmer auf 9 Kanälen wieder frei', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Reservierung · Villa, 4 Nächte', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Datumsänderung · auf Freitag verschoben', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Reservierung · Superior, 1 Nacht', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Morgenbericht gesendet · 3 Anreisen, 2 Abreisen', kind: 'report' },
    ],
    asleep: 'Sie: schlafen',
    awake: 'Sie: guten Morgen ☀️',
    stats: ['0 Doppelreservierungen', '9 Kanäle aktualisiert', '0 Extranets geöffnet'],
  },
  metro: {
    k1: '300+ Kanäle,',
    k2: 'eine Verbindung.',
    sub: 'OTAs, Großhändler, Metasuchen und GDS, alle auf einer Linie. Einmal verbinden, und Zleeper hält jeden Kanal aktuell.',
    lines: {
      ota: 'OTAs',
      vr: 'Ferienunterkünfte',
      whole: 'Großhändler & Bedbanks',
      meta: 'Metasuche',
      gds: 'GDS & Firmenreisen',
    },
    all: 'Alle Linien',
    searchTitle: 'Ist Ihr Kanal schon verbunden?',
    searchPh: 'Kanal eingeben, z. B. Traveloka',
    found: 'Verbunden',
    notFound: 'Noch nicht auf der Liste? Wir fügen jeden Monat neue Verbindungen hinzu. Sagen Sie uns, welche Sie brauchen.',
    ask: 'Nach einem Kanal fragen',
    browse: 'Alle Kanäle ansehen',
    hide: 'Liste ausblenden',
    hub: 'Zleeper',
  },
  zleepi: {
    "hi": "Hallo! Ich bin Zleepi 👋",
    "tag": "KI-Assistent",
    "k1": "Das ist Zleepi,",
    "k2": "Ihr KI-Assistent.",
    "sub": "Zleepi ist in Zleeper CRS eingebaut. Fragen Sie in Ihren eigenen Worten und Ihrer Sprache: Zleepi zeigt Ihnen, wie es geht, erledigt es für Sie und findet Wege, mehr Zimmer zu füllen. Bevor es etwas ändert, fragt es Sie immer.",
    "modes": [
      {
        "title": "Zeig mir, wie",
        "text": "Klare Antworten zu jeder Seite, von Ratenplänen bis zum Zimmer-Mapping."
      },
      {
        "title": "Mach das für mich",
        "text": "Setzt Sonderpreise, stoppt Verkäufe, sperrt Zimmer und richtet Zimmer und Preise im Chat ein."
      },
      {
        "title": "Gib mir Ideen",
        "text": "Erkennt ruhige Nächte im Voraus und schlägt vor, wie Sie sie füllen."
      }
    ],
    "langs": "Chattet in 10 Sprachen",
    "chat": {
      "status": "Online",
      "you1": "Setz für Heiligabend einen Sonderpreis für das Deluxe-Zimmer",
      "z1": "Das ist die Änderung. Soll ich sie speichern?",
      "cardTitle": "Sonderpreis",
      "cardPlan": "Deluxe · Nur Übernachtung · 24. Dez.",
      "cardNote": "pro Nacht",
      "from": "85 $",
      "to": "110 $",
      "confirm": "Speichern",
      "saved": "Gespeichert. Live auf Ihren verbundenen Kanälen.",
      "you2": "Wer reist morgen an?",
      "z2": "Morgen reisen 3 an: Sari (Deluxe, 2 Nächte), Tom & Emma (Villa, 4 Nächte), Kenji (Superior, 1 Nacht)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Lassen Sie Zleepi Ihr Haus führen, während Sie sich um Ihre Gäste kümmern.",
      "text": "Schalten Sie die Aufgaben ein, die Zleepi übernehmen soll. Zleepi arbeitet rund um die Uhr innerhalb Ihrer Grenzen und zeigt Ihnen jeden Schritt.",
      "live": "Aktiv",
      "soon": "Demnächst",
      "sp": {
        "name": "Smart Pricing",
        "text": "Hebt und senkt Ihre Zimmerpreise nach Nachfrage, Buchungstempo, Auslastung und Markt, damit jede Nacht das Beste bringt."
      },
      "limits": {
        "bottom": "Minimum",
        "base": "Basis",
        "max": "Maximum"
      },
      "safe": [
        "Nie unter Ihrem Mindestpreis oder über Ihrem Maximum",
        "Prüft dreimal täglich und bei jeder neuen Reservierung",
        "Lässt von Hand gesetzte Preise und Verkaufsstopps unangetastet",
        "Jederzeit pausieren oder ausschalten"
      ],
      "nextTitle": "Bald im Autopilot",
      "next": [
        {
          "name": "Gästekommunikation",
          "text": "Beantwortet Gästenachrichten und sendet Check-in-Infos."
        },
        {
          "name": "Upselling-Agent",
          "text": "Bietet Upgrades, frühen Check-in und späten Check-out an."
        },
        {
          "name": "Storno-Rückgewinnung",
          "text": "Verkauft stornierte Nächte schnell zum richtigen Preis neu."
        },
        {
          "name": "Kanaloptimierung",
          "text": "Platziert Ihre Zimmer dort, wo sie nach Provision am meisten bringen."
        }
      ]
    },
    "cta": "Zleepi kostenlos testen"
  },
  audience: {
    k1: 'Für wen',
    k2: 'ist Zleeper?',
    sub: 'Dasselbe System, eingerichtet so, wie Ihre Unterkunft arbeitet.',
    items: [
      {
        title: 'Hotels',
        desc: 'Zimmertypen, Ratenpläne und ein Rezeptionskalender für 10 bis 500 Zimmer.',
        perks: ['Gruppen- & Firmenraten', 'Housekeeping-Status', 'Night-Audit-Berichte'],
      },
      {
        title: 'Pensionen & B&Bs',
        desc: 'Alle Kanäle vom Handy aus steuern, ganz ohne IT-Kenntnisse.',
        perks: ['In 10 Minuten eingerichtet', 'Einfache Tagesansicht', 'Gästedaten bereit für WhatsApp'],
      },
      {
        title: 'Villen & Ferienunterkünfte',
        desc: 'Airbnb, Vrbo und OTAs synchron, ob eine Einheit oder fünfzig.',
        perks: ['Preise pro Einheit', 'Mindestaufenthalt', 'Abrechnungen für Eigentümer'],
      },
      {
        title: 'Hotelgruppen',
        desc: 'Alle Häuser mit einem Login, mit Berichten für die ganze Gruppe.',
        perks: ['Mehrere Häuser im Blick', 'Benutzerrollen', 'Berichte für die ganze Gruppe'],
      },
    ],
    cta: 'Kostenlos starten',
  },
};

export const site: SiteCopy = {
  header: {
    blog: 'Blog & Ratgeber',
    language: 'Sprache',
    menu: 'Menü öffnen',
    guides: '{n} Ratgeber',
  },
  lang: {
    title: 'Sprache wählen',
    detected: 'Erkannt:',
  },
  pricing: {
    perRoom: 'Zi.',
    perUnit: 'Einheit',
    unitOne: '{n} Zimmer / Einheit',
    unitMany: '{n} Zimmer / Einheiten',
  },
  blog: {
    badge: 'Ratgeber für Hotellerie & Vertrieb',
    lead: 'Channel Management',
    pop: '& PMS einfach erklärt',
    sub: 'Ausführliche Ratgeber, Technikvergleiche, praktische Abläufe und Umsatzstrategien für Gastgeber in Australien, Südostasien und weltweit.',
    all: 'Alle Ratgeber ansehen ({n})',
    read: 'Ratgeber lesen',
    minRead: '{n} Min. Lesezeit',
    articles: [
      {
        label: '★ Neuester Ratgeber',
        title: 'Wo listen? So melden Sie sich bei den Top-5-OTAs in Südostasien & Australien an',
        desc: 'Direkte Anmeldelinks, Marktanteile und Tipps zur Automatisierung für Booking.com, Agoda, Airbnb, Traveloka und Tiket.com.',
        chip: 'Top-5-OTA-Ratgeber',
      },
      {
        label: 'Technik',
        title: 'Channel Manager vs. PMS: Was ist der Unterschied?',
        desc: 'Das PMS steuert den Betrieb im Haus, der Channel Manager den Verkauf nach außen. So vereint Zleeper beides.',
        chip: 'PMS + Channel Manager',
      },
      {
        label: 'Strategie',
        title: 'Vorteile eines Channel Managers für Hotels',
        desc: 'Die 16 wichtigsten Vorteile: weniger Überbuchungen, 60+ Stunden pro Monat gespart, 300+ OTAs verwalten, mehr Umsatz.',
        chip: '16 Kernvorteile',
      },
      {
        label: 'So funktioniert’s',
        title: 'Wie funktioniert ein Channel Manager für Hotels?',
        desc: 'Schritt für Schritt: wie er das PMS mit OTAs verbindet, das Kontingent bündelt und Doppelreservierungen verhindert.',
        chip: '2-Wege-Synchronisierung',
      },
      {
        label: 'Grundlagen',
        title: 'Was ist ein Channel Manager für Hotels?',
        desc: 'Der Unterschied zwischen PMS, Channel Manager und Buchungsmaschine, wie die Synchronisierung funktioniert, und eine Checkliste für die Auswahl.',
        chip: 'PMS vs. CM vs. Engine',
      },
    ],
  },
  demo: {
    tag: '👋 30-Minuten-Demo',
    types: ['Boutique-Hotel', 'Ferienunterkunft', 'Pension / B&B', 'Großes Hotel'],
    openEmail: 'E-Mail-Programm öffnen',
    another: 'Weitere Anfrage senden',
    phName: 'Anna Müller',
    phEmail: 'z. B. anna@hotel.de',
    phLocation: 'z. B. München, Deutschland',
    error: 'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an sales@zleeperglobal.com.',
    errorTooMany: 'Zu viele Anfragen. Bitte versuchen Sie es in ein paar Minuten erneut.',
  },
  footer: {
    connectivities: 'OTA- & Kanalverbindungen',
    modules: ['Channel Manager', 'Rezeption (PMS)', 'Geschäftsanalysen', 'Buchungsmaschine'],
    blogHub: 'Blog & Ratgeber ({n} Ratgeber)',
    privacy: 'Datenschutzerklärung',
    articles: [
      '★ Anmeldung bei den Top-5-OTAs (Südostasien & Australien)',
      'Channel Manager vs. PMS',
      'Vorteile eines Channel Managers',
      'So funktioniert ein Channel Manager',
      'Was ist ein Channel Manager?',
      '10 Gründe für Zleeper',
    ],
  },
  join: {
    back: 'Zurück zur Startseite',
    h1a: 'Konto erstellen',
    h1b: 'Kostenlos starten',
    intro: 'Channel Manager und Rezeption an einem Ort. Registrieren Sie sich in weniger als einer Minute mit Ihrer E-Mail.',
    connecting: 'Kanal wird verbunden: {x}',
    perks: ['Kostenlos starten', 'In weniger als einer Minute bereit', 'Kostenlose Hilfe bei der Einrichtung'],
    koala: 'Hallo! Ich helfe Ihnen beim Start. Das dauert nur eine Minute.',
    steps: ['Angaben', 'Bestätigen', 'Passwort'],
    emailTitle: 'Kostenloses Konto erstellen',
    emailSub: 'Ein paar Angaben zu Ihnen. Ihre E-Mail ist Ihr Zleeper-Login.',
    firstName: 'Vorname',
    lastName: 'Nachname',
    optional: 'optional',
    phFirst: 'z. B. Anna',
    phLast: 'z. B. Müller',
    phone: 'Telefonnummer',
    phPhone: '151 23456789',
    searchCountry: 'Land oder Vorwahl suchen',
    noCountry: 'Kein Land gefunden',
    countryLabel: 'Ländervorwahl',
    emailLabel: 'E-Mail-Adresse',
    phEmail: 'z. B. manager@yourhotel.com',
    sendCode: 'Bestätigungscode senden',
    sending: 'Code wird gesendet...',
    codeTitle: 'Prüfen Sie Ihre E-Mails',
    codeSub: 'Wir haben einen 6-stelligen Code an {e} gesendet.',
    codeLabel: 'Bestätigungscode',
    verify: 'E-Mail bestätigen',
    verifying: 'Wird geprüft...',
    resend: 'Code erneut senden',
    resendIn: 'Code erneut senden in {s} s',
    changeEmail: 'Andere E-Mail verwenden',
    codeSpam: 'Nicht gefunden? Sehen Sie im Spam-Ordner nach.',
    pwTitle: 'Passwort erstellen',
    pwSub: 'E-Mail bestätigt: {e}',
    password: 'Passwort',
    password2: 'Passwort wiederholen',
    phPassword: 'Passwort erstellen',
    phPassword2: 'Passwort erneut eingeben',
    passwordHint: 'Mindestens 8 Zeichen, mit Buchstaben und Zahlen.',
    show: 'Anzeigen',
    hide: 'Verbergen',
    match: 'Stimmt',
    mismatch: 'Stimmt nicht',
    create: 'Kostenloses Konto erstellen',
    creating: 'Ihr Konto wird erstellt...',
    footer: 'Kostenlos starten · Ihr Passwort wird verschlüsselt',
    doneTag: 'Konto erstellt 🎉',
    doneTitle: 'Alles bereit!',
    doneTitleName: 'Alles bereit, {n}!',
    doneBody: 'Melden Sie sich bei Zleeper CRS mit {e} und Ihrem neuen Passwort an. Die Details haben wir Ihnen auch per E-Mail gesendet.',
    login: 'Bei Zleeper CRS anmelden',
    backHome: 'Zurück zur Startseite',
    errors: {
      firstName: 'Bitte geben Sie Ihren Vornamen ein.',
      phone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      codeInvalid: 'Der Code stimmt nicht. Bitte prüfen Sie ihn und versuchen Sie es erneut.',
      codeExpired: 'Dieser Code ist abgelaufen. Bitte fordern Sie einen neuen an.',
      wait: 'Bitte warten Sie kurz, bevor Sie einen neuen Code anfordern.',
      tooMany: 'Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.',
      unavailable: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.',
      send: 'Der Code konnte nicht gesendet werden. Bitte prüfen Sie die E-Mail-Adresse und versuchen Sie es erneut.',
      password: 'Bitte erstellen Sie ein Passwort mit 8 bis 72 Zeichen, mit Buchstaben und Zahlen.',
      passwordMatch: 'Die beiden Passwörter stimmen nicht überein.',
      exists: 'Für diese E-Mail gibt es bereits ein Konto. Melden Sie sich unter crs.zleeperglobal.com an.',
      session: 'Ihre Sitzung ist abgelaufen. Bitte beginnen Sie erneut.',
      create: 'Ihr Konto konnte nicht erstellt werden. Bitte versuchen Sie es erneut oder schreiben Sie an sales@zleeperglobal.com.',
    },
  },
  // Only the per-month suffix is still used (Pricing section).
  signup: {
    mo: '/Monat',
  },
};

export const extra: TranslationExtra = {
  pricing: {
    hotelCardBadge: 'Hotels, Motels & Pensionen',
    vrCardBadge: 'Villen & Ferienunterkünfte',
    perRoomMo: '/ Monat für 1–3 Zimmer',
    perUnitMo: '/ Monat für 1–2 Einheiten',
    hotelMinMax: '+5 $/Monat für jedes weitere Zimmer',
    vrMin: '+6 $/Monat für jede weitere Einheit',
    estSavings: 'Geschätzte Ersparnis pro Monat',
    coreFeaturesHeader: 'Alles inklusive, keine Zusatzmodule:',
    coreFeatures: [
      { title: 'Alle Kanäle, ein Kalender', desc: 'Booking.com, Agoda, Airbnb, Traveloka und 300+ weitere, in beide Richtungen synchron' },
      { title: 'Keine Doppelreservierungen', desc: 'Eine Reservierung auf einem Kanal schließt das Zimmer auf allen anderen' },
      { title: 'Rezeption leicht gemacht', desc: 'Walk-ins, Check-in, Check-out und Zimmersperren in einem Kalender' },
      { title: 'Ihre eigene Booking Engine', desc: 'Direktreservierungen auf Ihrer Website, 0 % Provision' },
      { title: 'Gewinn im Blick', desc: 'Umsatz pro Kanal, Ausgaben und Monatsgewinn' },
      { title: 'Zleepi KI-Assistent', desc: 'Fragen Sie in Ihrer Sprache: setzt Preise, sperrt Zimmer und liefert Ideen. Tägliches Kontingent inklusive' },
      { title: 'Smart Pricing mit Autopilot', desc: 'Preise, die der Nachfrage folgen, immer innerhalb Ihrer Grenzen' },
      { title: 'Kostenlose Einrichtungshilfe, unbegrenzte Nutzer', desc: 'Wir richten es mit Ihnen ein. Ihr ganzes Team, ohne Vertragsbindung' },
    ],
  },
  faq: {
    items: [
      { question: 'Wie lange dauert die Einrichtung?', answer: 'Die meisten Unterkünfte sind in unter 24 Stunden startklar. Unser Team übernimmt die Hauptarbeit und holt Ihre bestehenden Reservierungen ohne Aufpreis aus anderen Systemen.' },
      { question: 'Wie schnell werden die Kanäle synchronisiert?', answer: 'Wir nutzen sehr schnelle 2-Wege-Verbindungen per XML/API. Kommt eine Reservierung über Booking.com, sind alle anderen Kanäle in unter 30 Sekunden aktualisiert. Doppelreservierungen gibt es so praktisch nicht mehr.' },
      { question: 'Kann ich meinen eigenen Zahlungsanbieter nutzen?', answer: 'Ja! Zleeper arbeitet mit Stripe, PayPal und über 20 weiteren Zahlungsanbietern. Sie behalten die volle Kontrolle über Ihr Geld und Ihre Auszahlungen.' },
      { question: 'Welchen Support bieten Sie?', answer: 'Alle Tarife enthalten Live-Chat und E-Mail-Support rund um die Uhr. Größere Häuser bekommen zusätzlich einen festen Ansprechpartner und bevorzugten Telefonsupport.' },
      { question: 'Gibt es eine lange Vertragslaufzeit?', answer: 'Nein. Zleeper ist ein monatliches Abo. Sie können jederzeit kündigen oder den Tarif wechseln, ohne Gebühren.' },
      { question: 'Nehmen Sie Provision auf Reservierungen?', answer: 'Niemals. Sie zahlen ein monatliches Abo pro Zimmer oder Einheit und behalten 100 % Ihrer Einnahmen aus Reservierungen.' },
    ],
  },
  caseStudies: {
    unitsLabel: 'Einheiten',
    items: [
      { type: 'Boutique-Resort', location: 'Bali, Indonesien', statLabel: 'Mehr Umsatz aus Direktreservierungen', quote: 'Seit dem Wechsel zu Zleeper spart unser Rezeptionsteam jede Woche über 15 Stunden, und unser Anteil an Direktreservierungen hat sich verdoppelt.', role: 'Geschäftsführer', before: 'Ein altes Desktop-PMS, 3 Extranets per Hand gepflegt und häufige Überbuchungen in der Hauptsaison.', after: 'Ein einziger Zleeper-Kalender, automatische Synchronisierung mit 12 OTAs und eine eingebaute Direktbuchung.' },
      { type: 'Ferienunterkünfte', location: 'Zermatt, Schweiz', statLabel: 'Überbuchungen in 18 Monaten', quote: 'Die Synchronisierung ist absolut zuverlässig. Airbnb, Vrbo und Booking.com laufen ohne jede Verzögerung im Gleichtakt.', role: 'Betriebsleiterin', before: 'Reservierungen in Tabellen und 45 Minuten Verzögerung, die zu Doppelreservierungen führten.', after: 'Updates in unter 30 Sekunden auf allen Kanälen, automatische Gästenachrichten und ein geordneter Reinigungsplan.' },
      { type: 'Boutique-Stadthotel', location: 'Barcelona, Spanien', statLabel: 'RevPAR-Steigerung', quote: 'Allein die automatischen Preisregeln haben Zleeper im ersten Quartal zehnfach bezahlt gemacht.', role: 'Revenue Manager', before: 'Feste Preise, einmal pro Woche von Hand angepasst.', after: 'Preise, die sich automatisch nach Auslastung richten, und sofortige Anpassungen bei den OTAs je nach Nachfrage.' },
    ],
  },
  testimonials: {
    reviews: [
      { quote: '„Zleeper hat unser Geschäft verändert. Der Channel Manager ist absolut zuverlässig, und unser Direktumsatz ist deutlich gestiegen.“', tag: '+35 % Direktumsatz • Hotelmanager' },
      { quote: '„Als B&B-Inhaber brauchte ich etwas Einfaches, das trotzdem viel kann. Zleeper ist beides. Die automatischen Preise sparen mir jede Woche Stunden.“', tag: '12 Std. gespart/Woche • B&B-Inhaber' },
      { quote: '„Über 10 Objekte auf Airbnb und VRBO zu synchronisieren war ein Albtraum. Zleeper hat das an einem Tag gelöst. Jetzt ist alles an einem Ort.“', tag: 'Keine Überbuchungen • Ferienvermieterin' },
    ],
  },
};
