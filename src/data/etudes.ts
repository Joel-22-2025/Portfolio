// Études de cas des projets, en français et en anglais.
import type { CleProjet, Langue } from './textes'

export type Etude = {
  contexte: string
  probleme: string
  solution: string
  stack: string
  resultat: string
  points: string[]
}

const fr: Record<CleProjet, Etude> = {
  agriboussole: {
    contexte:
      "Projet du hackathon AgroTIC 2026, organisé à l'Université d'Abomey-Calavi, sur un thème précis\u00a0: un outil dynamique pour orienter les entrepreneurs agricoles et agroalimentaires au Bénin, au Sénégal et en Côte d'Ivoire.",
    probleme:
      "Des structures d'accompagnement (SAEI) existent, mais l'entrepreneur ne sait ni lesquelles contacter, ni laquelle correspond à l'avancement de son projet. L'information est dispersée entre trois pays, et la connexion n'est pas toujours disponible sur le terrain.",
    solution:
      "Un quiz de 7 questions situe l'entrepreneur parmi 7 phases, puis l'application lui recommande les structures de son pays, triées par ville et par phase. Il peut ensuite postuler aux offres, suivre des formations, écrire aux structures et interroger un assistant IA.",
    stack:
      "React, TypeScript et Tailwind CSS pour l'interface installable (PWA)\u00a0; API Django REST sécurisée par JWT avec trois rôles\u00a0; prise en charge de PostgreSQL\u00a0; score du quiz calculé côté serveur.",
    resultat: 'Projet récompensé et application en ligne.',
    points: [
      '2e meilleure solution numérique du hackathon AgroTIC 2026',
      "Un parcours complet, du quiz à la candidature auprès d'une structure",
      "Espaces dédiés à l'entrepreneur, à la structure et à l'administrateur",
      'Application installable sur mobile et consultable hors ligne',
    ],
  },
  prunelle: {
    contexte:
      "Application de gestion pour la pharmacie La Prunelle de Dieu, utilisée par deux profils\u00a0: l'administrateur, qui pilote l'activité, et le pharmacien, qui vend au comptoir.",
    probleme:
      "Dans une pharmacie, une vente touche à la fois la caisse, le stock et la facture. Si l'un des trois n'est pas mis à jour, les quantités deviennent fausses, les ruptures passent inaperçues et il est difficile de savoir qui a vendu quoi.",
    solution:
      "Chaque vente validée diminue le stock et crée la facture en une seule opération\u00a0: si le stock est insuffisant, rien n'est enregistré. Les entrées, sorties et inventaires gardent leur historique, et seule l'administration peut annuler une vente, avec une trace conservée.",
    stack:
      'React, Tailwind CSS et Firebase (authentification et Firestore), avec des règles de sécurité par rôle. Factures PDF avec jsPDF, tickets sur imprimante thermique en ESC/POS, graphiques avec Recharts.',
    resultat: 'Une application en ligne qui couvre toute la chaîne, du médicament à la facture.',
    points: [
      'Stock, vente et facture toujours synchronisés',
      'Numéros de vente et de facture uniques, attribués automatiquement',
      'Alertes de stock, ventes du jour et évolution visibles dès le tableau de bord',
      'Chaque pharmacien ne voit que ses propres ventes',
    ],
  },
  agenda: {
    contexte:
      'Agenda destiné aux médecins et aux soignants (infirmiers, sages-femmes, aides-soignants), dont le travail suit un cycle de permanences, de gardes et de repos plutôt que des semaines classiques.',
    probleme:
      "Avec des services de 24 heures qui se décalent en continu, les jours de travail changent chaque semaine. Il faut recompter à la main pour savoir si l'on sera libre à une date donnée, avec le risque d'oublier une garde ou de mal planifier sa vie de famille.",
    solution:
      "L'utilisateur choisit son cycle, indique la date et l'heure de départ, et le planning des 12 prochains mois se crée seul. Il peut composer son propre cycle, ajouter événements et notes, et régler des rappels qui tiennent compte de son temps de trajet.",
    stack:
      "Next.js, TypeScript et Tailwind CSS. Un moteur de calcul génère le planning\u00a0; les données restent sur l'appareil avec IndexedDB. Formulaires validés avec Zod et application installable (PWA).",
    resultat: 'Une application en ligne, simple à consulter au quotidien.',
    points: [
      '12 mois de planning générés en quelques étapes',
      "Jours libres, gardes et permanences visibles d'un coup d'œil",
      'Rappels réglables avant chaque service',
      'Fonctionne sans internet, avec des données gardées sur le téléphone',
    ],
  },
  signal: {
    contexte:
      'Projet phare réalisé pendant ma formation à la Fondation Fɛ́nú\u00a0: une plateforme locale qui relie les citoyens aux autorités de leur commune.',
    probleme:
      "Nid-de-poule, caniveau bouché, poteau électrique dangereux, tas d'ordures\u00a0: les habitants constatent ces problèmes chaque jour, mais n'ont pas de moyen simple de les signaler. Les autorités, elles, ne savent pas lesquels sont les plus urgents pour la population.",
    solution:
      "Un formulaire rapide permet de décrire le problème avec un texte, une photo ou une note vocale, et d'y joindre sa position. Les voisins votent et commentent\u00a0: plus un signalement reçoit de votes, plus il remonte dans la liste.",
    stack:
      'React, TypeScript et Tailwind CSS\u00a0; Firebase pour les comptes et la base de données en temps réel\u00a0; géolocalisation et enregistrement audio directement dans le navigateur.',
    resultat: 'Une plateforme fonctionnelle, de la publication au suivi.',
    points: [
      'Signalement par texte, photo ou note vocale, avec localisation',
      'Priorités fixées par les votes des habitants',
      'Suivi en trois états\u00a0: en attente, en cours, résolu',
      'Commentaires et réponses en temps réel',
    ],
  },
  joelstore: {
    contexte:
      "Boutique en ligne réalisée pour un test technique front-end, avec les produits d'une API publique de démonstration (Fake Store API).",
    probleme:
      "Une boutique perd ses visiteurs si le catalogue est lent, si une erreur réseau laisse une page vide ou si le panier disparaît au rechargement. L'enjeu était de traiter ces situations proprement, avec un code facile à faire évoluer.",
    solution:
      "Catalogue avec recherche, catégories et pagination, fiches produit et panier complet. Les réponses de l'API sont gardées en cache, chaque écran prévoit le chargement, l'erreur et la liste vide, et le panier comme les favoris sont conservés d'une visite à l'autre.",
    stack:
      'React, TypeScript et Vite\u00a0; TanStack Query pour les données, Zustand pour le panier et les favoris, Tailwind CSS et shadcn/ui pour l’interface, Vitest pour les tests.',
    resultat: 'Une boutique fluide, en ligne, avec une architecture claire.',
    points: [
      "Parcours d'achat fonctionnel, du catalogue au panier",
      'Panier, favoris et thème conservés après rechargement',
      'Images et pages chargées seulement quand il le faut',
      'Mode clair et mode sombre',
    ],
  },
  aktwifi: {
    contexte:
      "Dashboard d'administration pour AKT WIFI, une zone wifi où les clients se connectent avec un ticket après s'être identifiés.",
    probleme:
      "Le gérant d'une zone wifi doit savoir qui s'est connecté, quand et avec quel ticket, et pouvoir le retrouver en cas de contrôle ou de réclamation. Sans outil, ces informations restent difficiles à consulter et à transmettre.",
    solution:
      "Un tableau de bord réunit les inscrits et l'historique des connexions\u00a0: nom, contact, ticket, statut, date, adresse MAC et IP. Une recherche unique et des filtres par date et par statut mènent directement à la bonne ligne, et la liste s'exporte en un clic.",
    stack: 'React et Tailwind CSS pour le dashboard, Firebase pour la connexion des administrateurs et le stockage des données.',
    resultat: 'Une vue claire de l’activité, prête à être partagée.',
    points: [
      'Total des inscrits, connectés, en attente et du jour en haut de page',
      'Recherche par nom, téléphone, ticket ou adresse MAC',
      'Export CSV et version PDF imprimable',
      'Affichage adapté au téléphone comme à l’ordinateur',
    ],
  },
  restaurant: {
    contexte:
      'Site de Dayane Food, un restaurant local qui propose des plats béninois, la livraison à domicile ou au bureau et un service traiteur pour les événements.',
    probleme:
      "Par téléphone ou par message, une commande arrive souvent incomplète\u00a0: adresse oubliée, plat imprécis, prix à recalculer. Le restaurant avait aussi besoin d'une vitrine pour présenter ses menus, sans imposer un nouvel outil à son équipe.",
    solution:
      "Le client choisit son menu et sa boisson, le total se calcule automatiquement, puis la commande s'ouvre dans WhatsApp sous forme de message structuré\u00a0: client, adresse, plat, prix et remarques. Le restaurant continue de travailler avec l'application qu'il connaît déjà.",
    stack:
      'HTML, CSS et JavaScript, sans framework, pour un site léger. Commandes par lien WhatsApp, formulaire de contact avec Web3Forms, déploiement sur Vercel.',
    resultat: 'Un site en ligne qui sert à la fois de vitrine et de prise de commande.',
    points: [
      'Commandes complètes et lisibles, reçues sur WhatsApp',
      'Total calculé automatiquement pour le client',
      'Menus, livraison et service traiteur présentés au même endroit',
      'Aucun nouvel outil à apprendre pour le restaurant',
    ],
  },
  eleves: {
    contexte:
      "Application de gestion scolaire destinée à la direction d'un établissement\u00a0: le fondateur suit les élèves, les classes et les paiements depuis un même espace.",
    probleme:
      "Quand les inscriptions, les classes et les paiements sont suivis dans des registres séparés, retrouver un élève prend du temps, les erreurs de saisie se multiplient et la direction manque d'une vue d'ensemble.",
    solution:
      'Une interface unique regroupe les élèves, les classes, les séries, la comptabilité et les paiements. Chaque élève a son matricule, sa fiche se modifie en quelques clics et une recherche permet de le retrouver immédiatement.',
    stack:
      "Frontend React relié à une API REST Laravel\u00a0: l'interface et la logique métier restent séparées et peuvent évoluer indépendamment.",
    resultat: "Application en production, avec un accès réservé à l'établissement.",
    points: [
      'Dossiers des élèves centralisés et faciles à retrouver',
      'Ajout, modification et suppression depuis un seul écran',
      'Paiements et comptabilité dans le même outil',
    ],
  },
  contacts: {
    contexte:
      'Application personnelle de gestion de contacts, conçue pour pratiquer Next.js de bout en bout, de la base de données à l’interface.',
    probleme:
      "Des contacts répartis entre un téléphone, un fichier et des messages finissent en double ou incomplets. Et passer d'un outil à l'autre oblige souvent à tout ressaisir.",
    solution:
      "Un carnet unique pour ajouter, modifier, rechercher et trier ses contacts, avec une page dédiée aux favoris. L'import et l'export CSV permettent de reprendre une liste existante ou de la récupérer à tout moment.",
    stack:
      "Next.js et TypeScript pour l'interface et l'API, Prisma avec une base SQLite, validation des données avec Zod, Tailwind CSS et shadcn/ui.",
    resultat: 'Une application full stack complète dans un seul projet.',
    points: [
      'Création, modification, suppression et favoris',
      'Adresse email unique et données vérifiées avant enregistrement',
      'Import et export de la liste au format CSV',
    ],
  },
}

const en: Record<CleProjet, Etude> = {
  agriboussole: {
    contexte:
      'Built for the AgroTIC 2026 hackathon at the University of Abomey-Calavi, on a specific theme: a dynamic tool to guide farming and agri-food entrepreneurs in Benin, Senegal and Côte d’Ivoire.',
    probleme:
      'Support organisations (SAEI) do exist, but entrepreneurs do not know which ones to contact or which one fits the stage of their project. Information is scattered across three countries, and a connection is not always available in the field.',
    solution:
      'A 7-question quiz places the entrepreneur in one of 7 phases, then the app recommends organisations in their country, sorted by city and phase. They can then apply to offers, take training courses, message organisations and ask an AI assistant.',
    stack:
      'React, TypeScript and Tailwind CSS for the installable interface (PWA); a Django REST API secured with JWT and three roles; PostgreSQL support; quiz score computed on the server.',
    resultat: 'An award-winning project, live online.',
    points: [
      '2nd best digital solution at the AgroTIC 2026 hackathon',
      'A complete journey, from the quiz to applying to an organisation',
      'Dedicated areas for entrepreneurs, organisations and administrators',
      'Installable on mobile and available offline',
    ],
  },
  prunelle: {
    contexte:
      'Management app for the La Prunelle de Dieu pharmacy, used by two profiles: the administrator, who runs the business, and the pharmacist, who sells at the counter.',
    probleme:
      'In a pharmacy, one sale affects the till, the stock and the invoice at once. If one of them is not updated, quantities become wrong, shortages go unnoticed and it is hard to know who sold what.',
    solution:
      'Each confirmed sale reduces the stock and creates the invoice in a single operation: if stock is insufficient, nothing is saved. Stock entries, exits and inventories keep their history, and only the administrator can cancel a sale, with a record kept.',
    stack:
      'React, Tailwind CSS and Firebase (authentication and Firestore), with role-based security rules. PDF invoices with jsPDF, ESC/POS thermal printer receipts, charts with Recharts.',
    resultat: 'A live app covering the whole chain, from medicine to invoice.',
    points: [
      'Stock, sales and invoices always in sync',
      'Unique sale and invoice numbers, assigned automatically',
      'Stock alerts, daily sales and trends right on the dashboard',
      'Each pharmacist only sees their own sales',
    ],
  },
  agenda: {
    contexte:
      'A planner for doctors and healthcare staff (nurses, midwives, care assistants), whose work follows a cycle of duties, on-call shifts and rest rather than regular weeks.',
    probleme:
      'With 24-hour shifts that keep moving, working days change every week. People have to count by hand to know whether they will be free on a given date, and risk missing a shift or misplanning family life.',
    solution:
      'The user picks a cycle, sets the start date and time, and the next 12 months are planned automatically. They can build their own cycle, add events and notes, and set reminders that take travel time into account.',
    stack:
      'Next.js, TypeScript and Tailwind CSS. A calculation engine generates the schedule; data stays on the device with IndexedDB. Forms validated with Zod and an installable app (PWA).',
    resultat: 'A live app that is easy to check every day.',
    points: [
      '12 months of schedule generated in a few steps',
      'Days off, on-call shifts and duties visible at a glance',
      'Adjustable reminders before each shift',
      'Works without internet, with data kept on the phone',
    ],
  },
  signal: {
    contexte:
      'Flagship project built during my training at the Fɛ́nú Foundation: a local platform connecting citizens with the authorities of their town.',
    probleme:
      'Potholes, blocked drains, dangerous power poles, piles of rubbish: residents see these problems every day but have no simple way to report them. Authorities, in turn, do not know which ones matter most to people.',
    solution:
      'A quick form lets people describe the problem with text, a photo or a voice note, and attach their location. Neighbours vote and comment: the more votes a report gets, the higher it moves up the list.',
    stack:
      'React, TypeScript and Tailwind CSS; Firebase for accounts and the real-time database; geolocation and audio recording directly in the browser.',
    resultat: 'A working platform, from posting to follow-up.',
    points: [
      'Reports by text, photo or voice note, with location',
      'Priorities set by residents’ votes',
      'Three-step tracking: pending, in progress, resolved',
      'Real-time comments and replies',
    ],
  },
  joelstore: {
    contexte: 'Online store built for a front-end technical test, using products from a public demo API (Fake Store API).',
    probleme:
      'A store loses visitors if the catalogue is slow, if a network error leaves a blank page or if the cart disappears on reload. The challenge was to handle these situations properly, with code that is easy to extend.',
    solution:
      'A catalogue with search, categories and pagination, product pages and a complete cart. API responses are cached, every screen handles loading, errors and empty lists, and the cart and favourites are kept from one visit to the next.',
    stack:
      'React, TypeScript and Vite; TanStack Query for data, Zustand for the cart and favourites, Tailwind CSS and shadcn/ui for the interface, Vitest for tests.',
    resultat: 'A smooth store, live online, with a clear architecture.',
    points: [
      'A working shopping journey, from catalogue to cart',
      'Cart, favourites and theme kept after reload',
      'Images and pages loaded only when needed',
      'Light and dark modes',
    ],
  },
  aktwifi: {
    contexte: 'Admin dashboard for AKT WIFI, a wifi zone where customers identify themselves and connect with a ticket.',
    probleme:
      'The manager of a wifi zone needs to know who connected, when and with which ticket, and to find it again in case of an inspection or a complaint. Without a tool, this information is hard to consult and share.',
    solution:
      'One dashboard brings together sign-ups and connection history: name, contact, ticket, status, date, MAC and IP address. A single search and filters by date and status lead straight to the right row, and the list is exported in one click.',
    stack: 'React and Tailwind CSS for the dashboard, Firebase for administrator login and data storage.',
    resultat: 'A clear view of activity, ready to be shared.',
    points: [
      'Totals for sign-ups, connected, pending and today at the top',
      'Search by name, phone, ticket or MAC address',
      'CSV export and printable PDF version',
      'Layout suited to both phones and computers',
    ],
  },
  restaurant: {
    contexte:
      'Website of Dayane Food, a local restaurant offering Beninese dishes, home and office delivery, and catering for events.',
    probleme:
      'By phone or message, orders often arrive incomplete: missing address, unclear dish, price to work out again. The restaurant also needed a showcase for its menus, without forcing a new tool on its team.',
    solution:
      'Customers choose their menu and drink, the total is calculated automatically, then the order opens in WhatsApp as a structured message: customer, address, dish, price and notes. The restaurant keeps working with the app it already knows.',
    stack:
      'HTML, CSS and JavaScript, with no framework, for a lightweight site. Orders through a WhatsApp link, contact form with Web3Forms, deployed on Vercel.',
    resultat: 'A live website that is both a showcase and an ordering tool.',
    points: [
      'Complete, readable orders received on WhatsApp',
      'Total calculated automatically for the customer',
      'Menus, delivery and catering presented in one place',
      'No new tool for the restaurant to learn',
    ],
  },
  eleves: {
    contexte:
      'School management app for the head of a school: the founder follows students, classes and payments from a single place.',
    probleme:
      'When enrolments, classes and payments are tracked in separate registers, finding a student takes time, data entry errors multiply and management lacks an overview.',
    solution:
      'A single interface brings together students, classes, streams, accounting and payments. Each student has a registration number, their record can be edited in a few clicks and a search finds them immediately.',
    stack:
      'React frontend connected to a Laravel REST API: interface and business logic stay separate and can evolve independently.',
    resultat: 'App in production, with access restricted to the school.',
    points: [
      'Student records centralised and easy to find',
      'Add, edit and delete from a single screen',
      'Payments and accounting in the same tool',
    ],
  },
  contacts: {
    contexte: 'Personal contact management app, designed to practise Next.js end to end, from the database to the interface.',
    probleme:
      'Contacts spread across a phone, a file and messages end up duplicated or incomplete. And moving from one tool to another often means typing everything again.',
    solution:
      'A single address book to add, edit, search and sort contacts, with a dedicated favourites page. CSV import and export make it possible to bring in an existing list or get it back at any time.',
    stack:
      'Next.js and TypeScript for the interface and the API, Prisma with a SQLite database, data validation with Zod, Tailwind CSS and shadcn/ui.',
    resultat: 'A complete full stack app in a single project.',
    points: [
      'Create, edit, delete and mark as favourite',
      'Unique email address and data checked before saving',
      'Import and export the list as CSV',
    ],
  },
}

export const etudes: Record<Langue, Record<CleProjet, Etude>> = { fr, en }
