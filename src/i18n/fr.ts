import type { HomeCopy } from '../home/copy';
import type { SiteCopy } from './en';
import type { TranslationExtra } from './extras';

export const home: HomeCopy = {
  hero: {
    tag: 'Channel manager + réception',
    s1: 'Des réservations sur',
    s2: 'plus de 300 canaux ?',
    s3: 'Un seul calendrier',
    s4: 'garde tout synchronisé.',
    sub: 'Zleeper relie votre établissement à Booking.com, Agoda, Airbnb, Expedia, Traveloka et des centaines d’autres. Une réservation arrive sur un canal, et tous les autres se mettent à jour en quelques secondes.',
    trial: 'Commencer gratuitement',
    demo: 'Voir une démo en direct',
    noCard: 'Sans carte bancaire · Prêt en moins de 10 minutes',
    hubTitle: 'Calendrier Zleeper',
    live: 'En direct',
    newRes: 'Nouvelle réservation',
    synced: 'Disponibilités envoyées à {n} canaux',
    tapHint: 'Touchez un canal pour envoyer une réservation test',
    rooms: ['Deluxe', 'Supérieure', 'Familiale', 'Villa'],
    nights: '{n} nuits',
    night: '1 nuit',
    oneLess: '−1 chambre',
    ok: 'synchronisé',
    proof: ['Plus de 2 500 établissements', '4,9/5 sur Capterra et G2', 'Mise en place et migration offertes'],
  },
  ticker: 'Connecté à',
  features: {
    k1: 'Les tâches de réception,',
    k2: 'c’est réglé.',
    sub: 'Tarifs, réservations, ventes directes et rapports au même endroit. Essayez-les ici même.',
    rate: {
      tag: 'Gestion des tarifs',
      title: 'Changez un tarif une seule fois',
      desc: 'Fixez votre tarif de base et Zleeper envoie le bon prix à chaque canal, avec la majoration choisie pour chacun.',
      base: 'Tarif de base',
      direct: 'Votre site',
      tonight: 'par nuit',
    },
    cal: {
      tag: 'Réception',
      title: 'Toutes les réservations, un calendrier',
      desc: 'Clients de passage, clients OTA et clients directs côte à côte. Cliquez sur une nuit libre pour ajouter un client de passage, ou sur un client pour faire son check-in.',
      walkIn: 'De passage',
      inHouse: 'Sur place',
      arriving: 'Arrive',
      days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    },
    direct: {
      tag: 'Moteur de réservation',
      title: 'Gardez la commission',
      desc: 'Les clients qui réservent sur votre propre site vous paient directement. Pas de 15–20 % reversés à une OTA.',
      nights: 'Nuits',
      rate: 'Prix par nuit',
      viaOta: 'Via une OTA (18 %)',
      viaDirect: 'Sur votre site',
      keep: 'Vous gardez {x} de plus',
    },
    reports: {
      tag: 'Rapports',
      title: 'Voyez quel canal rapporte le plus',
      desc: 'Chiffre d’affaires, nuitées et prix moyen de chaque canal, mis à jour en direct.',
      tabs: ['Chiffre d’affaires', 'Nuitées', 'Prix moyen'],
    },
  },
  night: {
    k1: 'Zleeper assure',
    k2: 'le service de nuit.',
    sub: 'Les réservations ne s’arrêtent pas à 18 h. Pendant que vous dormez, Zleeper les accepte, ferme la chambre partout ailleurs et prépare la liste des clients avant le petit-déjeuner.',
    drag: 'Faites glisser pour traverser la nuit',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Réservation · Deluxe, 2 nuits', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Annulation · chambre rouverte sur 9 canaux', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Réservation · Villa, 4 nuits', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Changement de date · déplacée à vendredi', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Réservation · Supérieure, 1 nuit', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Rapport du matin envoyé · 3 arrivées, 2 départs', kind: 'report' },
    ],
    asleep: 'Vous : en train de dormir',
    awake: 'Vous : bonjour ☀️',
    stats: ['0 double réservation', '9 canaux mis à jour', '0 extranet ouvert'],
  },
  metro: {
    k1: 'Plus de 300 canaux,',
    k2: 'une seule connexion.',
    sub: 'OTA, grossistes, métamoteurs et GDS, tous sur la même ligne. Connectez-vous une fois et Zleeper garde chacun à jour.',
    lines: {
      ota: 'OTA',
      vr: 'Locations de vacances',
      whole: 'Grossistes et bedbanks',
      meta: 'Métamoteurs',
      gds: 'GDS et entreprises',
    },
    all: 'Toutes les lignes',
    searchTitle: 'Votre canal est-il connecté ?',
    searchPh: 'Tapez un canal, par ex. Traveloka',
    found: 'Connecté',
    notFound: 'Pas encore dans la liste ? Nous ajoutons de nouvelles connexions chaque mois. Dites-nous celle dont vous avez besoin.',
    ask: 'Demander pour un canal',
    browse: 'Voir tous les canaux',
    hide: 'Masquer la liste',
    hub: 'Zleeper',
  },
  zleepi: {
    "hi": "Salut ! Moi, c’est Zleepi 👋",
    "tag": "Assistant IA",
    "k1": "Voici Zleepi,",
    "k2": "votre assistant IA.",
    "sub": "Zleepi est intégré à Zleeper CRS. Posez vos questions avec vos mots et dans votre langue : il vous montre comment faire, le fait pour vous et trouve des idées pour remplir plus de chambres. Il vous demande toujours avant de modifier quoi que ce soit.",
    "modes": [
      {
        "title": "Montre-moi comment",
        "text": "Des réponses claires sur chaque écran, des plans tarifaires au mapping des chambres."
      },
      {
        "title": "Fais-le pour moi",
        "text": "Fixe des prix spéciaux, arrête les ventes, bloque des chambres et configure chambres et tarifs depuis le chat."
      },
      {
        "title": "Donne-moi des idées",
        "text": "Repère les nuits creuses à venir et propose comment les remplir."
      }
    ],
    "langs": "Parle 10 langues",
    "chat": {
      "status": "En ligne",
      "you1": "Mets un prix spécial pour le réveillon de Noël sur la chambre Deluxe",
      "z1": "Voici la modification. Je l’enregistre ?",
      "cardTitle": "Tarif personnalisé",
      "cardPlan": "Deluxe · Chambre seule · 24 déc.",
      "cardNote": "par nuit",
      "from": "85 $",
      "to": "110 $",
      "confirm": "Enregistrer",
      "saved": "Enregistré. En ligne sur vos canaux connectés.",
      "you2": "Qui arrive demain ?",
      "z2": "3 arrivées demain : Sari (Deluxe, 2 nuits), Tom & Emma (Villa, 4 nuits), Kenji (Supérieure, 1 nuit)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Laissez Zleepi gérer votre établissement pendant que vous vous occupez de vos clients.",
      "text": "Activez les tâches que vous voulez confier à Zleepi. Il travaille jour et nuit dans les limites que vous fixez et vous montre chacune de ses actions.",
      "live": "Actif",
      "soon": "Bientôt",
      "sp": {
        "name": "Tarification intelligente",
        "text": "Augmente et baisse vos tarifs selon la demande, le rythme des réservations, l’occupation et le marché, pour tirer le meilleur de chaque nuit."
      },
      "limits": {
        "bottom": "Plancher",
        "base": "Base",
        "max": "Max"
      },
      "safe": [
        "Jamais sous votre prix plancher ni au-dessus de votre maximum",
        "Vérifie trois fois par jour et à chaque nouvelle réservation",
        "Ne touche pas aux prix fixés à la main ni aux arrêts de vente",
        "Mettez en pause ou désactivez à tout moment"
      ],
      "nextTitle": "Bientôt sur Autopilot",
      "next": [
        {
          "name": "Communication clients",
          "text": "Répond aux messages et envoie les infos d’arrivée."
        },
        {
          "name": "Agent de vente additionnelle",
          "text": "Propose surclassements, arrivée anticipée et départ tardif."
        },
        {
          "name": "Récupération des annulations",
          "text": "Revend vite les nuits annulées, au bon prix."
        },
        {
          "name": "Optimisation des canaux",
          "text": "Place vos chambres là où elles rapportent le plus après commission."
        }
      ]
    },
    "cta": "Essayer Zleepi gratuitement"
  },
  audience: {
    k1: 'Zleeper,',
    k2: 'c’est pour qui ?',
    sub: 'Le même système, réglé selon le fonctionnement de votre établissement.',
    items: [
      {
        title: 'Hôtels',
        desc: 'Types de chambres, plans tarifaires et calendrier de réception, de 10 à 500 chambres.',
        perks: ['Tarifs groupes et entreprises', 'Suivi du ménage', 'Rapports d’audit de nuit'],
      },
      {
        title: 'Maisons d’hôtes et B&B',
        desc: 'Gérez tous vos canaux depuis votre téléphone, sans informaticien.',
        perks: ['Prêt en 10 minutes', 'Vue du jour toute simple', 'Infos clients prêtes pour WhatsApp'],
      },
      {
        title: 'Villas et locations de vacances',
        desc: 'Airbnb, Vrbo et OTA synchronisés, que vous ayez un logement ou cinquante.',
        perks: ['Prix par logement', 'Durée minimum de séjour', 'Relevés pour les propriétaires'],
      },
      {
        title: 'Groupes hôteliers',
        desc: 'Tous vos établissements avec un seul accès, et des rapports pour tout le groupe.',
        perks: ['Vue multi-établissements', 'Rôles des utilisateurs', 'Rapports pour tout le groupe'],
      },
    ],
    cta: 'Commencer gratuitement',
  },
};

export const site: SiteCopy = {
  header: {
    blog: 'Blog et guides',
    language: 'Langue',
    menu: 'Ouvrir le menu',
    guides: '{n} guides',
  },
  lang: {
    title: 'Choisir la langue',
    detected: 'Détecté :',
  },
  pricing: {
    perRoom: 'ch.',
    perUnit: 'logement',
    unitOne: '{n} chambre / logement',
    unitMany: '{n} chambres / logements',
  },
  blog: {
    badge: 'Guides hôtellerie et distribution',
    lead: 'Maîtrisez la gestion',
    pop: 'des canaux et le PMS',
    sub: 'Des guides complets, des comparatifs, des méthodes concrètes et des stratégies de revenus pour les hôteliers en Australie, en Asie du Sud-Est et partout dans le monde.',
    all: 'Voir tous les guides ({n})',
    read: 'Lire le guide',
    minRead: '{n} min de lecture',
    articles: [
      {
        label: '★ Dernier guide',
        title: 'Où publier ? Inscrivez-vous sur les 5 grandes OTA d’Asie du Sud-Est et d’Australie',
        desc: 'Liens d’inscription directs, parts de marché et conseils d’automatisation pour Booking.com, Agoda, Airbnb, Traveloka et Tiket.com.',
        chip: 'Guide des 5 OTA',
      },
      {
        label: 'Technologie',
        title: 'Channel manager ou PMS : quelle différence ?',
        desc: 'Le PMS gère le quotidien interne, le channel manager gère la vente à l’extérieur. Voyez comment Zleeper réunit les deux.',
        chip: 'PMS + Channel Manager',
      },
      {
        label: 'Stratégie',
        title: 'Les avantages d’un channel manager hôtelier',
        desc: 'Les 16 avantages clés : moins de surréservations, plus de 60 h gagnées par mois, plus de 300 OTA et davantage de revenus.',
        chip: '16 avantages clés',
      },
      {
        label: 'Fonctionnement',
        title: 'Comment fonctionne un channel manager hôtelier ?',
        desc: 'Étape par étape : comment il relie le PMS aux OTA, regroupe les disponibilités et empêche les doubles réservations.',
        chip: 'Synchronisation bidirectionnelle',
      },
      {
        label: 'Les bases',
        title: 'Qu’est-ce qu’un channel manager hôtelier ?',
        desc: 'Comprenez la différence entre PMS, channel manager et moteur de réservation, la synchronisation et les points à vérifier avant de choisir.',
        chip: 'PMS vs CM vs Moteur',
      },
    ],
  },
  demo: {
    tag: '👋 Démo de 30 minutes',
    types: ['Hôtel boutique', 'Location de vacances', 'Chambres d’hôtes', 'Grand hôtel'],
    openEmail: 'Ouvrir la messagerie',
    another: 'Envoyer une autre demande',
    phName: 'Claire Martin',
    phEmail: 'par ex. claire@hotel.com',
    phLocation: 'par ex. Nice, France',
    error: 'Votre demande n\'a pas pu être envoyée. Veuillez réessayer ou écrire à sales@zleeperglobal.com.',
    errorTooMany: 'Trop de demandes. Veuillez réessayer dans quelques minutes.',
  },
  footer: {
    connectivities: 'Connexions OTA et canaux',
    modules: ['Channel manager', 'Réception (PMS)', 'Analyse d’activité', 'Moteur de réservation'],
    blogHub: 'Blog et guides ({n} guides)',
    privacy: 'Politique de confidentialité',
    articles: [
      '★ S’inscrire sur les 5 grandes OTA (Asie du Sud-Est et Australie)',
      'Channel manager ou PMS',
      'Avantages du channel manager',
      'Comment fonctionne un channel manager',
      'Qu’est-ce qu’un channel manager ?',
      '10 raisons de choisir Zleeper',
    ],
  },
  join: {
    back: 'Retour à l\'accueil',
    h1a: 'Créez votre compte',
    h1b: 'Gratuit pour commencer',
    intro: 'Votre channel manager et votre réception au même endroit. Inscrivez-vous avec votre e-mail en moins d’une minute.',
    connecting: 'Connexion du canal : {x}',
    perks: ['Gratuit pour commencer', 'Prêt en moins d’une minute', 'Aide gratuite pour configurer votre établissement'],
    koala: 'Bonjour ! Je vous aide à démarrer. Ça ne prend qu’une minute.',
    steps: ['Profil', 'Vérification', 'Mot de passe'],
    emailTitle: 'Créez votre compte gratuit',
    emailSub: 'Quelques infos sur vous. Votre e-mail sera votre identifiant Zleeper.',
    firstName: 'Prénom',
    lastName: 'Nom',
    optional: 'facultatif',
    phFirst: 'ex. Marie',
    phLast: 'ex. Dupont',
    phone: 'Téléphone',
    phPhone: '6 12 34 56 78',
    searchCountry: 'Rechercher un pays ou un indicatif',
    noCountry: 'Aucun pays trouvé',
    countryLabel: 'Indicatif du pays',
    emailLabel: 'Adresse e-mail',
    phEmail: 'ex. manager@yourhotel.com',
    sendCode: 'Envoyer le code de vérification',
    sending: 'Envoi du code...',
    codeTitle: 'Consultez vos e-mails',
    codeSub: 'Nous avons envoyé un code à 6 chiffres à {e}.',
    codeLabel: 'Code de vérification',
    verify: 'Vérifier l\'e-mail',
    verifying: 'Vérification...',
    resend: 'Renvoyer le code',
    resendIn: 'Renvoyer le code dans {s} s',
    changeEmail: 'Utiliser une autre adresse',
    codeSpam: 'Introuvable ? Regardez dans vos spams.',
    pwTitle: 'Créez votre mot de passe',
    pwSub: 'E-mail vérifié : {e}',
    password: 'Mot de passe',
    password2: 'Confirmer le mot de passe',
    phPassword: 'Créez un mot de passe',
    phPassword2: 'Saisissez à nouveau le mot de passe',
    passwordHint: 'Au moins 8 caractères, avec des lettres et des chiffres.',
    show: 'Afficher',
    hide: 'Masquer',
    match: 'Identiques',
    mismatch: 'Différents',
    create: 'Créer mon compte gratuit',
    creating: 'Création de votre compte...',
    footer: 'Gratuit pour commencer · Votre mot de passe est chiffré',
    doneTag: 'Compte créé 🎉',
    doneTitle: 'Tout est prêt !',
    doneTitleName: 'Tout est prêt, {n} !',
    doneBody: 'Connectez-vous à Zleeper CRS avec {e} et le mot de passe que vous venez de créer. Nous vous avons aussi envoyé les détails par e-mail.',
    login: 'Se connecter à Zleeper CRS',
    backHome: 'Retour à l\'accueil',
    errors: {
      firstName: 'Veuillez saisir votre prénom.',
      phone: 'Veuillez saisir un numéro de téléphone valide.',
      email: 'Veuillez saisir une adresse e-mail valide.',
      codeInvalid: 'Ce code n\'est pas correct. Vérifiez-le et réessayez.',
      codeExpired: 'Ce code a expiré. Veuillez en demander un nouveau.',
      wait: 'Veuillez patienter un instant avant de demander un autre code.',
      tooMany: 'Trop de tentatives. Veuillez réessayer dans quelques minutes.',
      unavailable: 'Une erreur est survenue. Veuillez réessayer dans un instant.',
      send: 'Nous n\'avons pas pu envoyer le code. Vérifiez l\'adresse e-mail et réessayez.',
      password: 'Veuillez créer un mot de passe de 8 à 72 caractères, avec des lettres et des chiffres.',
      passwordMatch: 'Les deux mots de passe ne sont pas identiques.',
      exists: 'Cette adresse a déjà un compte. Connectez-vous sur crs.zleeperglobal.com.',
      session: 'Votre session a expiré. Veuillez recommencer.',
      create: 'Nous n\'avons pas pu créer votre compte. Veuillez réessayer ou écrire à sales@zleeperglobal.com.',
    },
  },
  // Only the per-month suffix is still used (Pricing section).
  signup: {
    mo: '/mois',
  },
};

export const extra: TranslationExtra = {
  pricing: {
    hotelCardBadge: 'Hôtels, motels et maisons d’hôtes',
    vrCardBadge: 'Villas et locations de vacances',
    perRoomMo: '/ mois pour 1–3 chambres',
    perUnitMo: '/ mois pour 1–2 logements',
    hotelMinMax: '+5 $/mois par chambre en plus',
    vrMin: '+6 $/mois par logement en plus',
    estSavings: 'Économies mensuelles estimées',
    coreFeaturesHeader: 'Tout compris, sans option payante :',
    coreFeatures: [
      { title: 'Tous les canaux, un calendrier', desc: 'Booking.com, Agoda, Airbnb, Traveloka et plus de 300 autres, synchronisés dans les deux sens' },
      { title: 'Fini les doubles réservations', desc: 'Une réservation sur un canal ferme la chambre sur tous les autres' },
      { title: 'Réception simplifiée', desc: 'Clients sans réservation, arrivées, départs et blocages dans un calendrier' },
      { title: 'Votre propre Booking engine', desc: 'Réservations directes sur votre site, 0 % de commission' },
      { title: 'Voyez votre bénéfice', desc: 'Revenus par canal, dépenses et bénéfice mensuel' },
      { title: 'Assistant IA Zleepi', desc: 'Demandez dans votre langue : il fixe les prix, bloque des chambres et propose des idées. Quota quotidien inclus' },
      { title: 'Tarification intelligente avec Autopilot', desc: 'Des tarifs qui suivent la demande, toujours dans vos limites' },
      { title: 'Aide à l’installation gratuite, utilisateurs illimités', desc: 'Nous l’installons avec vous. Toute votre équipe, sans engagement' },
    ],
  },
  faq: {
    items: [
      { question: 'Combien de temps faut-il pour démarrer ?', answer: 'La plupart des établissements sont opérationnels en moins de 24 heures. Notre équipe s’occupe du plus gros et reprend vos réservations existantes, sans frais supplémentaires.' },
      { question: 'La synchronisation des canaux est-elle rapide ?', answer: 'Nous utilisons des connexions XML/API bidirectionnelles très rapides. Quand une réservation arrive sur Booking.com, tous les autres canaux sont mis à jour en moins de 30 secondes : les doubles réservations disparaissent presque complètement.' },
      { question: 'Puis-je utiliser mon propre prestataire de paiement ?', answer: 'Oui ! Zleeper fonctionne avec Stripe, PayPal et plus de 20 autres solutions de paiement. Vous gardez la main sur votre argent et vos versements.' },
      { question: 'Quel support proposez-vous ?', answer: 'Toutes les formules incluent un chat en direct et un support par e-mail 24h/24, 7j/7. Les plus grands établissements ont aussi un responsable de compte et un support téléphonique prioritaire.' },
      { question: 'Faut-il s’engager sur la durée ?', answer: 'Non. Zleeper est un abonnement mensuel. Vous pouvez annuler ou changer de formule quand vous voulez, sans pénalité.' },
      { question: 'Prenez-vous une commission sur les réservations ?', answer: 'Jamais. Vous payez un abonnement mensuel par chambre ou logement et vous gardez 100 % de vos revenus de réservation.' },
    ],
  },
  caseStudies: {
    unitsLabel: 'logements',
    items: [
      { type: 'Resort boutique', location: 'Bali, Indonésie', statLabel: 'Hausse des revenus en direct', quote: 'Passer à Zleeper a fait gagner plus de 15 heures par semaine à notre réception et doublé nos réservations directes.', role: 'Directeur général', before: 'Un vieux PMS installé sur ordinateur, 3 extranets gérés à la main et des surréservations fréquentes en haute saison.', after: 'Un seul calendrier Zleeper, une synchronisation automatique avec 12 OTA et un module de réservation directe intégré.' },
      { type: 'Collection de locations de vacances', location: 'Zermatt, Suisse', statLabel: 'Surréservations en 18 mois', quote: 'La synchronisation est d’une fiabilité totale. Airbnb, Vrbo et Booking.com restent alignés, sans aucun décalage.', role: 'Directrice des opérations', before: 'Des réservations suivies sur tableur et 45 minutes de décalage qui créaient des doubles réservations.', after: 'Des mises à jour en moins de 30 secondes sur tous les canaux, des messages clients automatiques et un planning de ménage organisé.' },
      { type: 'Hôtel boutique en ville', location: 'Barcelone, Espagne', statLabel: 'Hausse du RevPAR', quote: 'Rien qu’avec les règles de prix automatiques, Zleeper a été rentabilisé 10 fois dès le premier trimestre.', role: 'Responsable des revenus', before: 'Des tarifs fixes, changés à la main une fois par semaine.', after: 'Des prix qui s’ajustent seuls selon le taux d’occupation, et des changements immédiats sur les OTA selon la demande.' },
    ],
  },
  testimonials: {
    reviews: [
      { quote: '« Zleeper a changé notre activité. Le channel manager est d’une grande fiabilité, et nos revenus en direct ont fortement augmenté. »', tag: '+35 % de revenus directs • Directeur d’hôtel' },
      { quote: '« Avec mon B&B, je voulais un outil simple mais complet. Zleeper est les deux. Les tarifs automatiques me font gagner des heures chaque semaine. »', tag: '12 h gagnées/semaine • Propriétaire de B&B' },
      { quote: '« Synchroniser plus de 10 logements sur Airbnb et VRBO était un cauchemar. Zleeper a tout réglé en une journée. Tout est enfin au même endroit. »', tag: 'Zéro surréservation • Hôte en location de vacances' },
    ],
  },
};
