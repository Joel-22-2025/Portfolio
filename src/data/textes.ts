// Tous les textes du site, en français et en anglais.
// `en` doit avoir exactement la même forme que `fr` : TypeScript le vérifie.
const fr = {
  titrePage: 'Joël BODJRENOU | Développeur Full Stack web & mobile, Cotonou',
  menu: {
    navigation: 'Navigation principale',
    ouvrir: 'Ouvrir le menu',
    fermer: 'Fermer le menu',
    langue: 'Langue du site',
    contact: 'Contact',
    profilDesigner: 'Profil Designer',
    profilDeveloppeur: 'Profil Développeur',
    liens: [
      { id: 'accueil', label: 'Accueil' },
      { id: 'projets-recents', label: 'Projets récents' },
      { id: 'competences', label: 'Compétences' },
      { id: 'apropos', label: 'À propos' },
      { id: 'projets', label: 'Mes projets' },
      { id: 'offres', label: 'Offres' },
    ],
  },
  accueil: {
    badge: 'Développeur web & mobile',
    titre: 'Développeur Full\u00a0Stack',
    accroche:
      'Mon objectif est de transformer vos idées en applications web et mobile performantes, intuitives et scalables.',
    cv: 'Télécharger mon CV',
    projets: 'Mes projets',
    portrait: 'Portrait de',
  },
  projetsRecents: {
    titreDegrade: 'Mes projets',
    titreSuite: 'récents',
    intro:
      'Découvrez une sélection de mes dernières réalisations en développement full stack, où chaque projet reflète ma maîtrise technique, ma passion pour les technologies modernes et mon engagement envers des solutions performantes.',
    voir: 'Voir le projet',
  },
  competences: {
    titre: 'Mes compétences',
    intro: 'Une expertise complète en full stack pour créer des applications performantes et modernes.',
  },
  apropos: {
    titre: 'À propos de moi',
    texte:
      "Passionné par la technologie et le développement web depuis mon plus jeune âge, je suis un développeur full stack motivé par la création d'expériences utilisateur exceptionnelles. Ma spécialité réside dans la transformation de concepts en applications performantes et intuitives sur web et mobile, en combinant design réfléchi et code de qualité.",
    points: [
      "Plus de 3 ans d'expérience en développement web et mobile full stack.",
      "Diplômé en Système Informatique & logiciel à l'UATM Gasa-Formation du Bénin.",
      '10 projets web et mobile développés, pour des clients et pour mes propres produits.',
      "2e meilleure solution numérique au hackathon AgroTIC 2026, avec une application web et mobile intégrant un assistant d'intelligence artificielle.",
    ],
  },
  parcours: {
    titre: 'Mon parcours',
    etapes: [
      {
        type: 'travail',
        titre: 'Stage professionnel – Développeur Full Stack',
        lieu: 'Niyi Expertise, Cotonou',
        periode: 'Depuis octobre 2026',
        description:
          "Développement d'une plateforme de vente de véhicules, d'une plateforme de location de résidences meublées et d'une plateforme de nutrition. Intégration de maquettes web et d'API REST.",
      },
      {
        type: 'prix',
        titre: '2e meilleure solution numérique – Hackathon AgroTIC 2026',
        lieu: "Université d'Abomey-Calavi",
        periode: 'Novembre 2026',
        description:
          "Application web et mobile intégrant un assistant d'intelligence artificielle, pour orienter les entrepreneurs agricoles et agroalimentaires vers les SAEI au Bénin, au Sénégal et en Côte d'Ivoire.",
      },
      {
        type: 'travail',
        titre: 'Stagiaire Développeur web',
        lieu: 'IBETHEL, Abomey-Calavi',
        periode: 'Juin 2025 – Août 2025',
        description:
          "Création d'une application web avec HTML, CSS, JavaScript et Firebase. Intégration de maquettes Figma avec React, Redux Toolkit, TanStack Query, Zod et shadcn/ui.",
      },
      {
        type: 'travail',
        titre: 'Développeur web',
        lieu: 'Fondation Fɛ́nú, Cotonou',
        periode: 'Depuis mars 2025',
        description:
          "Conception de sites vitrines et d'applications web avec React et WordPress, déploiement continu sur Vercel et versioning avec Git. Projet phare\u00a0: SignalUrgente.",
      },
    ],
  },
  projets: {
    titre: 'Mes projets',
    intro:
      'Un aperçu de mes réalisations en développement full stack, alliant performance, qualité de code et expérience utilisateur exceptionnelle.',
    noteTitre: 'Note\u00a0:',
    note: "Les projets présentés ici ne représentent qu'une partie de mon travail. Certains demeurent confidentiels en raison d'accords de confidentialité avec les clients, tandis que d'autres sont encore en cours de réalisation.",
    voir: 'Voir',
    prive: 'Accès privé',
    apercu: 'Aperçu du projet',
    etude: {
      voir: 'Étude de cas',
      fermer: "Fermer l'étude de cas",
      contexte: 'Contexte',
      probleme: 'Problème',
      solution: 'Solution',
      stack: 'Développement & stack',
      resultats: 'Résultats',
    },
    liste: {
      agriboussole: {
        titre: 'AgriBoussole',
        categorie: 'Application web (PWA)',
        description:
          "Projet classé 2e au hackathon AgroTIC 2026. AgriBoussole oriente les entrepreneurs agricoles du Bénin, du Sénégal et de Côte d'Ivoire vers les structures d'accompagnement adaptées à leur phase, grâce à un quiz et à un assistant IA. Installable et consultable hors ligne.",
      },
      prunelle: {
        titre: 'La Prunelle de Dieu',
        categorie: 'Gestion de pharmacie',
        description:
          "Application de gestion que j'ai développée pour la pharmacie La Prunelle de Dieu\u00a0: médicaments, entrées et sorties de stock, inventaire et ventes. Elle génère les factures en PDF, imprime les tickets de caisse et adapte les accès au rôle de chacun, administrateur ou pharmacien.",
      },
      agenda: {
        titre: 'Agenda du médecin',
        categorie: 'Application web (PWA)',
        description:
          "Agenda que j'ai créé pour les médecins\u00a0: à partir de leur cycle de travail (permanence, garde, repos), il calcule 12 mois de planning et montre les jours libres. Il s'installe sur le téléphone, garde les données sur l'appareil et gère alarmes, événements et notes.",
      },
      signal: {
        titre: 'SignalUrgente',
        categorie: 'Application web',
        description:
          "Plateforme citoyenne pour signaler les urgences et les irrégularités observées dans sa commune. Chacun publie un message, une photo ou une note vocale avec sa position\u00a0; les autres réagissent et commentent en temps réel.",
      },
      joelstore: {
        titre: 'JoelStore',
        categorie: 'Application e-commerce',
        description:
          "Boutique en ligne développée en React et TypeScript à partir d'une API REST de démonstration. Elle propose un catalogue filtré par catégorie, des fiches produit, un panier et des favoris conservés d'une visite à l'autre, ainsi qu'un mode sombre.",
      },
      aktwifi: {
        titre: 'AKT WIFI',
        categorie: 'Dashboard administratif',
        description:
          "Dashboard de gestion d'une zone wifi, développé avec React et Firebase. L'administrateur suit les inscrits et l'historique des connexions, recherche par nom, téléphone ou ticket, filtre par date et par statut, puis exporte les données en CSV ou en PDF.",
      },
      restaurant: {
        titre: 'Dayane Food',
        categorie: 'Site pour restaurant',
        description:
          'Site du restaurant Dayane Food, développé en HTML, CSS et JavaScript. Le client découvre les menus, remplit le formulaire de livraison et sa commande part directement sur le WhatsApp du restaurant, depuis une interface responsive.',
      },
      eleves: {
        titre: 'Gestion des élèves',
        categorie: 'Application web full stack',
        description:
          "Application de gestion scolaire développée avec React et une API Laravel, actuellement en production. Elle centralise les élèves, les classes, les séries, les paiements et la comptabilité, avec un espace réservé au fondateur de l'établissement.",
      },
      contacts: {
        titre: 'ContactBook',
        categorie: 'Gestion de contacts',
        description:
          "Application de gestion de contacts réalisée avec Next.js et Prisma sur une base SQLite. Elle permet d'ajouter, de rechercher et de trier ses contacts, de marquer ses favoris, puis d'importer ou d'exporter la liste au format CSV.",
      },
    },
  },
  offres: {
    titre: 'Offres développement',
    intro:
      "Des sites et applications rapides, responsives et mis en ligne. Choisissez une offre\u00a0: un email pré-rempli s'ouvre pour en discuter.",
    populaire: 'Le plus demandé',
    choisir: 'Choisir cette offre',
    note: 'Tarifs indicatifs, confirmés après un premier échange. Nom de domaine et hébergement non inclus.',
    sujetEmail: 'Offre\u00a0: {offre}',
    corpsEmail:
      "Bonjour Joël,\n\nJe suis intéressé(e) par l'offre «\u00a0{offre}\u00a0» ({prix}).\n\nMon projet\u00a0:\n\nMon délai\u00a0:\n\nMerci,\n",
    liste: [
      {
        titre: 'Landing page',
        prix: 'À partir de 150 €',
        description: "Une page en ligne rapidement, à partir de votre maquette ou d'une mise en page simple.",
        points: [
          'Intégration responsive mobile et desktop',
          'Formulaire de contact ou lien WhatsApp',
          'SEO de base',
          'Mise en ligne',
          'Livraison en 5 à 7 jours',
        ],
        vedette: false,
      },
      {
        titre: 'Site vitrine',
        prix: 'À partir de 500 €',
        description: 'Un site complet pour présenter votre activité, vos services et vos réalisations.',
        points: [
          'Développement React, rapide et responsive',
          'Contenus modifiables sans coder',
          'Version bilingue FR/EN en option',
          'SEO de base et statistiques de visites',
          'Mise en ligne en 2 à 3 semaines',
        ],
        vedette: true,
      },
      {
        titre: 'Application web ou mobile',
        prix: 'Sur devis',
        description: 'Plateforme web, application mobile ou back-office, développée selon votre besoin.',
        points: [
          'Web\u00a0: React ou Next.js',
          'Mobile\u00a0: React Native ou Flutter',
          'Back-office et comptes utilisateurs',
          'Paiement Mobile Money et notifications',
          'Déploiement et suivi',
        ],
        vedette: false,
      },
    ],
  },
  quiSuisJe: {
    titre: 'Qui suis-je\u00a0?',
    texte:
      "Développeur Full Stack passionné par la création d'applications web et mobile performantes, modernes et faciles à utiliser.",
    chiffres: [
      { valeur: '3+ ans', texte: 'Expérience en développement web et mobile' },
      { valeur: 'Full Stack', texte: 'Spécialisation en technologies modernes web et mobile' },
      { valeur: '4.9/5', texte: 'Satisfaction moyenne de mes projets et collaborations' },
      { valeur: '2e prix', texte: 'Hackathon AgroTIC 2026, solution web et mobile avec IA' },
    ],
  },
  contact: {
    titreDegrade: 'Travaillons',
    titreSuite: 'ensemble\u00a0!',
    intro:
      'Une idée, un projet ou simplement une envie de discuter technologie\u00a0? Contactez-moi et construisons ensemble des applications web et mobile exceptionnelles.',
    nom: 'Votre nom',
    nomExemple: 'Entrez votre nom',
    email: 'Adresse email',
    emailExemple: 'votre@email.com',
    type: 'Type de projet',
    typeChoix: 'Sélectionner le type de projet',
    types: ['Application web', 'Application mobile', "Refonte d'application", 'Développement web & mobile'],
    details: 'Détails du projet',
    detailsExemple: 'Parlez-moi de votre projet ou de vos besoins...',
    envoyer: 'Envoyer le message',
    envoi: 'Envoi en cours…',
    succes: 'Message envoyé avec succès\u00a0!',
    echec: "Le message n'a pas pu être envoyé. Réessayez ou écrivez-moi par email.",
    infos: 'Informations de contact',
    infoEmail: 'Email',
    infoTelephone: 'Téléphone',
    infoAdresse: 'Adresse',
    adresse: 'Cotonou, Bénin',
    reseaux: 'Mes réseaux',
    reseauxTexte: 'En savoir plus sur moi à travers mes réseaux.',
  },
  pied: {
    texte:
      "Développeur Full Stack passionné par la création d'applications web et mobile performantes, scalables et innovantes.",
    competences: 'Compétences',
    domaines: [
      'React, Next.js & Tailwind CSS',
      'Laravel, PHP & API REST',
      'Firebase, MySQL & PostgreSQL',
      'Développement mobile (Flutter)',
    ],
    navigation: 'Navigation',
    droits: 'Tous droits réservés.',
  },
}

export type Textes = typeof fr
export type CleProjet = keyof Textes['projets']['liste']

const en: Textes = {
  titrePage: 'Joël BODJRENOU | Full Stack web & mobile developer, Cotonou',
  menu: {
    navigation: 'Main navigation',
    ouvrir: 'Open menu',
    fermer: 'Close menu',
    langue: 'Site language',
    contact: 'Contact',
    profilDesigner: 'Designer Profile',
    profilDeveloppeur: 'Developer Profile',
    liens: [
      { id: 'accueil', label: 'Home' },
      { id: 'projets-recents', label: 'Recent projects' },
      { id: 'competences', label: 'Skills' },
      { id: 'apropos', label: 'About' },
      { id: 'projets', label: 'My projects' },
      { id: 'offres', label: 'Offers' },
    ],
  },
  accueil: {
    badge: 'Web & mobile developer',
    titre: 'Full\u00a0Stack Developer',
    accroche: 'My goal is to transform your ideas into performant, intuitive and scalable web and mobile applications.',
    cv: 'Download my CV',
    projets: 'My projects',
    portrait: 'Portrait of',
  },
  projetsRecents: {
    titreDegrade: 'My recent',
    titreSuite: 'projects',
    intro:
      'Discover a selection of my latest full stack development achievements, where each project reflects my technical mastery, my passion for modern technologies and my commitment to performant solutions.',
    voir: 'View project',
  },
  competences: {
    titre: 'My skills',
    intro: 'Complete full stack expertise to create performant and modern applications.',
  },
  apropos: {
    titre: 'About me',
    texte:
      "Passionate about technology and web development since a young age, I'm a full stack developer motivated by creating exceptional user experiences. My specialty lies in transforming concepts into performant and intuitive applications on web and mobile, combining thoughtful design with quality code.",
    points: [
      'Over 3 years of experience in full stack web and mobile development.',
      'Graduated in Computer Systems & Software from UATM Gasa-Formation in Benin.',
      '10 web and mobile projects built, for clients and for my own products.',
      '2nd best digital solution at the AgroTIC 2026 hackathon, with a web and mobile app featuring an artificial intelligence assistant.',
    ],
  },
  parcours: {
    titre: 'My journey',
    etapes: [
      {
        type: 'travail',
        titre: 'Professional internship – Full Stack Developer',
        lieu: 'Niyi Expertise, Cotonou',
        periode: 'Since October 2026',
        description:
          'Development of a vehicle sales platform, a furnished residence rental platform and a nutrition platform. Integration of web designs and REST APIs.',
      },
      {
        type: 'prix',
        titre: '2nd best digital solution – AgroTIC 2026 Hackathon',
        lieu: 'University of Abomey-Calavi',
        periode: 'November 2026',
        description:
          'Web and mobile app featuring an artificial intelligence assistant, guiding farming and agri-food entrepreneurs towards support organisations (SAEI) in Benin, Senegal and Côte d’Ivoire.',
      },
      {
        type: 'travail',
        titre: 'Web Developer Intern',
        lieu: 'IBETHEL, Abomey-Calavi',
        periode: 'June 2025 – August 2025',
        description:
          'Built a web application with HTML, CSS, JavaScript and Firebase. Turned Figma designs into React interfaces with Redux Toolkit, TanStack Query, Zod and shadcn/ui.',
      },
      {
        type: 'travail',
        titre: 'Web Developer',
        lieu: 'Fɛ́nú Foundation, Cotonou',
        periode: 'Since March 2025',
        description:
          'Design of business websites and web applications with React and WordPress, continuous deployment on Vercel and version control with Git. Flagship project: SignalUrgente.',
      },
    ],
  },
  projets: {
    titre: 'My projects',
    intro:
      'An overview of my full stack development achievements, combining performance, code quality and exceptional user experience.',
    noteTitre: 'Note:',
    note: 'The projects presented here represent only part of my work. Some remain confidential due to confidentiality agreements with clients, while others are still in progress.',
    voir: 'View',
    prive: 'Private access',
    apercu: 'Preview of the project',
    etude: {
      voir: 'Case study',
      fermer: 'Close the case study',
      contexte: 'Context',
      probleme: 'Problem',
      solution: 'Solution',
      stack: 'Development & stack',
      resultats: 'Results',
    },
    liste: {
      agriboussole: {
        titre: 'AgriBoussole',
        categorie: 'Web application (PWA)',
        description:
          "Ranked 2nd at the AgroTIC 2026 hackathon. AgriBoussole guides farming entrepreneurs in Benin, Senegal and Côte d'Ivoire to the support organisations that fit their stage, using a quiz and an AI assistant. Installable and available offline.",
      },
      prunelle: {
        titre: 'La Prunelle de Dieu',
        categorie: 'Pharmacy management',
        description:
          'Management app I built for the La Prunelle de Dieu pharmacy: medicines, stock movements, inventory and sales. It generates PDF invoices, prints receipts and adapts access to each role, administrator or pharmacist.',
      },
      agenda: {
        titre: "Doctor's planner",
        categorie: 'Web application (PWA)',
        description:
          'Planner I created for doctors: from their work cycle (duty, on-call, rest), it calculates 12 months of schedule and shows their days off. It installs on the phone, keeps data on the device and handles alarms, events and notes.',
      },
      signal: {
        titre: 'SignalUrgente',
        categorie: 'Web application',
        description:
          'Citizen platform for reporting emergencies and irregularities seen in your town. Anyone can post a message, a photo or a voice note with their location; others react and comment in real time thanks to Firebase.',
      },
      joelstore: {
        titre: 'JoelStore',
        categorie: 'E-commerce application',
        description:
          'Online store built with React and TypeScript on top of a demo REST API. It offers a catalogue filtered by category, product pages, a cart and favourites kept from one visit to the next, as well as a dark mode.',
      },
      aktwifi: {
        titre: 'AKT WIFI',
        categorie: 'Admin dashboard',
        description:
          'Dashboard for managing a wifi zone, built with React and Firebase. The administrator tracks sign-ups and connection history, searches by name, phone or ticket, filters by date and status, then exports the data as CSV or PDF.',
      },
      restaurant: {
        titre: 'Dayane Food',
        categorie: 'Restaurant website',
        description:
          "Website of the Dayane Food restaurant, built with HTML, CSS and JavaScript. Customers browse the menus, fill in the delivery form and their order goes straight to the restaurant's WhatsApp, from a responsive interface.",
      },
      eleves: {
        titre: 'Student management',
        categorie: 'Full stack web application',
        description:
          "School management app built with React and a Laravel API, currently in production. It brings together students, classes, streams, payments and accounting, with a dedicated area for the school's founder.",
      },
      contacts: {
        titre: 'ContactBook',
        categorie: 'Contact management',
        description:
          'Contact management app built with Next.js and Prisma on a SQLite database. Users can add, search and sort contacts, mark favourites, then import or export the list as CSV.',
      },
    },
  },
  offres: {
    titre: 'Development offers',
    intro: 'Fast, responsive websites and apps, deployed and live. Pick an offer: a pre-filled email opens so we can talk.',
    populaire: 'Most requested',
    choisir: 'Choose this offer',
    note: 'Indicative prices, confirmed after a first conversation. Domain name and hosting not included.',
    sujetEmail: 'Offer: {offre}',
    corpsEmail:
      'Hello Joël,\n\nI am interested in the "{offre}" offer ({prix}).\n\nMy project:\n\nMy deadline:\n\nThank you,\n',
    liste: [
      {
        titre: 'Landing page',
        prix: 'From €150',
        description: 'A page online quickly, from your design or a simple layout.',
        points: [
          'Responsive build for mobile and desktop',
          'Contact form or WhatsApp link',
          'Basic SEO',
          'Go-live',
          'Delivered in 5 to 7 days',
        ],
        vedette: false,
      },
      {
        titre: 'Business website',
        prix: 'From €500',
        description: 'A complete website to present your business, services and work.',
        points: [
          'Fast, responsive React build',
          'Content you can edit without code',
          'Optional FR/EN bilingual version',
          'Basic SEO and visitor analytics',
          'Live in 2 to 3 weeks',
        ],
        vedette: true,
      },
      {
        titre: 'Web or mobile app',
        prix: 'Custom quote',
        description: 'Web platform, mobile app or back office, built around your needs.',
        points: [
          'Web: React or Next.js',
          'Mobile: React Native or Flutter',
          'Back office and user accounts',
          'Mobile Money payment and notifications',
          'Deployment and follow-up',
        ],
        vedette: false,
      },
    ],
  },
  quiSuisJe: {
    titre: 'Who am I?',
    texte: 'Full Stack Developer passionate about creating performant, modern and user-friendly web and mobile applications.',
    chiffres: [
      { valeur: '3+ years', texte: 'Experience in web and mobile development' },
      { valeur: 'Full Stack', texte: 'Specialization in modern web and mobile technologies' },
      { valeur: '4.9/5', texte: 'Average satisfaction of my projects and collaborations' },
      { valeur: '2nd prize', texte: 'AgroTIC 2026 hackathon, web and mobile solution with AI' },
    ],
  },
  contact: {
    titreDegrade: "Let's work",
    titreSuite: 'together!',
    intro:
      "Got an idea, a project or just want to discuss technology? Contact me and let's build exceptional web and mobile applications together.",
    nom: 'Your name',
    nomExemple: 'Enter your name',
    email: 'Email address',
    emailExemple: 'your@email.com',
    type: 'Project type',
    typeChoix: 'Select the project type',
    types: ['Web application', 'Mobile application', 'Application redesign', 'Web & mobile development'],
    details: 'Project details',
    detailsExemple: 'Tell me about your project or your needs...',
    envoyer: 'Send message',
    envoi: 'Sending…',
    succes: 'Message sent successfully!',
    echec: 'The message could not be sent. Please try again or email me.',
    infos: 'Contact information',
    infoEmail: 'Email',
    infoTelephone: 'Phone',
    infoAdresse: 'Address',
    adresse: 'Cotonou, Benin',
    reseaux: 'My networks',
    reseauxTexte: 'Learn more about me through my networks.',
  },
  pied: {
    texte: 'Full Stack Developer passionate about creating performant, scalable and innovative web and mobile applications.',
    competences: 'Skills',
    domaines: [
      'React, Next.js & Tailwind CSS',
      'Laravel, PHP & REST API',
      'Firebase, MySQL & PostgreSQL',
      'Mobile development (Flutter)',
    ],
    navigation: 'Navigation',
    droits: 'All rights reserved.',
  },
}

export const textes = { fr, en }
export type Langue = keyof typeof textes
