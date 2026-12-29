// Textes propres au profil designer (page /designer), en français et en anglais.
// `communs` remplace les textes du même nom de textes.ts ; le reste n'existe que sur cette page.
import { textes } from './textes'
import type { CleProjet, Langue, Textes } from './textes'

type ParProjet = Record<CleProjet, string>
type Bloc = { titre: string; texte: string }

type TextesDesigner = {
  communs: Partial<Textes>
  /** Choix de design, affichés dans l'étude de cas à la place de la partie technique. */
  design: ParProjet
  designTitre: string
  discuter: string
  resultats: string
  competences: string[]
  confiance: { titre: string; intro: string; specialisations: string; liste: string[] }
  methode: { titre: string; intro: string; etapes: Bloc[] }
  services: { titre: string; intro: string; liste: Bloc[] }
  temoignages: { titre: string; intro: string; bouton: string; message: string; precedent: string; suivant: string; avis: string; exemple: string }
  contact: { delai: string; donnees: string }
}

/** Reprend titres et catégories des projets, avec des descriptions orientées design. */
const decrire = (langue: Langue, descriptions: ParProjet) => {
  const liste = { ...textes[langue].projets.liste }
  for (const cle of Object.keys(liste) as CleProjet[]) liste[cle] = { ...liste[cle], description: descriptions[cle] }
  return liste
}

const fr: TextesDesigner = {
  communs: {
    titrePage: 'Joël BODJRENOU | Designer UI/UX web & mobile, Cotonou',
    menu: { ...textes.fr.menu, liens: textes.fr.menu.liens.filter((l) => l.id !== 'offres') },
    accueil: {
      ...textes.fr.accueil,
      badge: 'UI/UX & Product Design',
      titre: 'Designer UI/UX web, mobile & SaaS',
      accroche:
        "Je conçois des expériences simples et efficaces pour aider les entreprises à mieux performer, au Bénin et à l'international.",
      projets: 'Voir mes projets',
    },
    projetsRecents: {
      titreDegrade: 'Mes projets',
      titreSuite: 'récents',
      intro:
        'Découvrez une sélection de mes dernières réalisations en design UI/UX, où chaque projet reflète mon souci du détail, ma créativité et ma passion pour des expériences utilisateur uniques.',
      voir: 'Site web',
    },
    competences: {
      titre: 'Mes compétences',
      intro: 'Un mélange de créativité et de technique pour concevoir des interfaces intuitives et engageantes.',
    },
    apropos: {
      titre: 'À propos de moi',
      texte:
        "Passionné par la technologie depuis mon plus jeune âge, je m'intéresse autant à l'expérience vécue par l'utilisateur qu'au code qui la rend possible. Cette double approche me permet d'allier créativité, sens du détail et compréhension des besoins, pour concevoir des interfaces belles, utiles et réalisables.",
      points: [
        "Plus de 3 ans d'expérience dans la création d'interfaces web et mobile.",
        "Diplômé en Système Informatique & logiciel à l'UATM Gasa-Formation du Bénin.",
        'Des interfaces variées\u00a0: santé, agriculture, éducation, restauration et e-commerce.',
        'Des maquettes pensées par un développeur, donc prêtes à être intégrées.',
      ],
    },
    projets: {
      ...textes.fr.projets,
      intro: 'Un aperçu de mes réalisations en design UI/UX, alliant créativité, ergonomie et sens du détail.',
      voir: 'Site web',
      liste: decrire('fr', {
        agriboussole:
          "Interface d'orientation pour les entrepreneurs agricoles du Bénin, du Sénégal et de Côte d'Ivoire. Le parcours les mène d'un quiz court à la structure d'accompagnement adaptée, sur ordinateur comme sur téléphone.",
        prunelle:
          "Interface de gestion pour une pharmacie. Le tableau de bord résume le stock, les alertes et les ventes du jour, et l'enregistrement d'une vente reste accessible à tout moment pour l'équipe au comptoir.",
        agenda:
          "Agenda mobile pour les médecins et les soignants. L'interface les guide dans le choix de leur cycle de travail, puis montre clairement leurs gardes, leurs permanences et leurs jours libres.",
        signal:
          "Plateforme citoyenne conçue comme un fil d'actualité. Chaque signalement réunit texte, photo ou note vocale, position et état d'avancement dans une même carte, facile à lire et à commenter.",
        joelstore:
          "Interface de boutique en ligne. Catalogue filtré par catégorie, cartes produit homogènes, panier et favoris toujours visibles dans l'en-tête, avec un mode clair et un mode sombre.",
        aktwifi:
          "Dashboard d'administration d'une zone wifi. Quatre indicateurs, une recherche et des filtres suffisent pour retrouver une connexion dans un tableau dense qui reste lisible.",
        restaurant:
          "Site vitrine d'un restaurant béninois. Une identité chaleureuse met les plats en avant et conduit le visiteur vers la commande, qui se termine sur WhatsApp.",
        eleves:
          "Interface de gestion scolaire pour la direction d'un établissement. Élèves, classes, séries et paiements partagent la même navigation et les mêmes tableaux, pour une prise en main rapide.",
        contacts:
          "Interface de gestion de contacts. Ajout, recherche, tri et favoris tiennent dans un seul écran, avec un message qui guide l'utilisateur quand la liste est encore vide.",
      }),
    },
    offres: {
      ...textes.fr.offres,
      titre: 'Offres design',
      intro:
        "Des maquettes claires et prêtes pour le développement. Choisissez une offre\u00a0: un email pré-rempli s'ouvre pour en discuter.",
      sujetEmail: 'Offre design\u00a0: {offre}',
      liste: [
        {
          titre: 'Landing page',
          prix: 'À partir de 120 €',
          description: "Pour lancer un produit, un événement ou une offre avec une page claire qui donne envie d'agir.",
          points: [
            'Maquette Figma desktop et mobile',
            'Structure pensée pour la conversion',
            'Mise en page de vos textes',
            '2 séries de modifications',
            'Livraison en 3 à 5 jours',
          ],
          vedette: false,
        },
        {
          titre: 'Site vitrine',
          prix: 'À partir de 350 €',
          description:
            'Pour une PME, un hôtel, un cabinet ou une association qui veut présenter son activité avec une image professionnelle.',
          points: [
            'Maquettes desktop et mobile',
            'Guide de style\u00a0: couleurs, typographies, boutons',
            'Prototype cliquable',
            '3 séries de modifications',
            'Fichiers prêts pour le développeur',
          ],
          vedette: true,
        },
        {
          titre: 'Application web ou mobile',
          prix: 'Sur devis',
          description:
            "Pour une startup ou un produit numérique\u00a0: une application conçue de bout en bout, de l'idée aux écrans finaux.",
          points: [
            'Parcours utilisateurs et wireframes',
            'Écrans haute fidélité',
            'Design system',
            'Prototype interactif',
            'Passation et suivi avec les développeurs',
          ],
          vedette: false,
        },
      ],
    },
    quiSuisJe: {
      titre: 'Qui suis-je\u00a0?',
      texte: "Designer UI/UX passionné par la création d'expériences digitales intuitives, esthétiques et fonctionnelles.",
      chiffres: [
        { valeur: '3+ ans', texte: 'Expérience en design et développement digital' },
        { valeur: 'UI/UX', texte: 'Conception d’interfaces web et mobile' },
        { valeur: 'Full Stack', texte: 'De la maquette à la mise en ligne, avec React, Tailwind CSS et Laravel' },
        { valeur: '4.9/5', texte: 'Satisfaction moyenne de mes projets et collaborations' },
      ],
    },
    contact: {
      ...textes.fr.contact,
      intro:
        "Une idée, un projet ou simplement une envie d'échanger\u00a0? Contactez-moi et construisons ensemble des expériences digitales uniques.",
      types: ['Design web', 'Design mobile', 'Refonte de site', 'Design web & mobile'],
    },
    pied: {
      ...textes.fr.pied,
      texte: "Designer UI/UX passionné par la création d'expériences digitales intuitives et esthétiques sur web et mobile.",
      domaines: [
        'Design UI/UX (Figma)',
        'Prototypage & responsive',
        'Intégration web (HTML, CSS, Tailwind, React)',
        "Design d'applications mobiles",
      ],
    },
  },
  discuter: 'Discutons de votre projet',
  resultats: 'Résultats',
  competences: ['Figma', 'UI/UX', 'Wireframes', 'Prototypage', 'Design web & mobile', 'Responsive design', 'Tailwind CSS', 'shadcn/ui'],
  designTitre: 'Choix de design',
  design: {
    agriboussole:
      "La page d'accueil répond à une seule question et propose deux actions claires\u00a0: identifier sa phase ou explorer les structures. Les étapes sont numérotées, le vert rappelle l'agriculture et l'assistant IA reste à portée de clic.",
    prunelle:
      "Un menu latéral fixe et quatre indicateurs donnent l'état de la pharmacie d'un coup d'œil. «\u00a0Nouvelle vente\u00a0», l'action la plus fréquente, est placée en haut de l'écran. Le bleu et le turquoise restent sobres et évoquent l'univers de la santé.",
    agenda:
      "La configuration avance étape par étape\u00a0: profession, cycle, puis date de départ. L'utilisateur n'a rien à calculer, et le calendrier distingue visuellement chaque type de journée. L'interface est pensée d'abord pour le téléphone, consulté entre deux services.",
    signal:
      "Le fil reprend des gestes déjà connus\u00a0: réagir, commenter, localiser, partager. La note vocale permet de participer sans avoir à écrire, et une étiquette de statut montre si le problème est en attente, en cours ou résolu.",
    joelstore:
      "Toutes les cartes suivent le même ordre\u00a0: catégorie, image, nom, prix, puis achat. Le violet est réservé aux actions et au filtre actif, ce qui guide l'œil. Le chargement, l'erreur et la liste vide ont chacun leur affichage.",
    aktwifi:
      "Chaque indicateur a sa couleur et son icône pour être reconnu sans être lu. La recherche et les filtres sont placés juste au-dessus du tableau, et les statuts apparaissent sous forme d'étiquettes colorées.",
    restaurant:
      "Le rouge et l'orange, chauds et appétissants, accompagnent une grande photo de plat. Le bouton «\u00a0Commander\u00a0» se détache dans le menu et l'accès à WhatsApp reste visible, pour commander en quelques clics.",
    eleves:
      "Un menu latéral sombre sépare la navigation du contenu, affiché sur fond clair. Les actions sont répétées à la même place sur chaque ligne, et la suppression est en rouge pour éviter les erreurs.",
    contacts:
      "Le vert est réservé à l'action principale, «\u00a0Nouveau contact\u00a0». Trois compteurs résument la liste, les outils d'import et d'export sont regroupés, et l'écran vide explique quoi faire au lieu de rester blanc.",
  },
  confiance: {
    titre: 'Ils me font confiance',
    intro: 'Marques, entreprises et structures accompagnées.',
    specialisations: 'Spécialisations',
    liste: ['Sites vitrines & landing pages', 'Applications mobiles', 'Dashboards & SaaS', 'Design system & prototypes'],
  },
  methode: {
    titre: 'Ma méthode de travail',
    intro: 'Un processus clair, de la compréhension du besoin à la livraison avec les développeurs.',
    etapes: [
      { titre: 'Compréhension du besoin', texte: 'Brief, objectifs, contraintes techniques et utilisateurs cibles.' },
      { titre: 'Recherche & structure', texte: 'Parcours, contenus, arborescence et priorisation des écrans.' },
      { titre: 'Wireframes', texte: "Mise en page fonctionnelle avant l'habillage visuel." },
      { titre: 'UI Design', texte: 'Design system léger, composants, états et responsive.' },
      { titre: 'Prototype', texte: 'Prototype cliquable Figma pour valider avant le développement.' },
      { titre: 'Livraison & suivi', texte: 'Spécifications pour les développeurs, ressources et ajustements après retours.' },
    ],
  },
  services: {
    titre: 'Services',
    intro: 'Ce que je peux faire pour votre produit ou votre marque.',
    liste: [
      { titre: 'UI/UX Design', texte: "Interfaces web et mobile centrées sur l'utilisateur et vos objectifs." },
      { titre: "Design d'applications mobiles", texte: 'Parcours, écrans, design system et prototype.' },
      { titre: 'Dashboards & SaaS', texte: 'Denses mais lisibles\u00a0: tableaux, filtres, états et écrans vides.' },
      { titre: 'Prototype interactif', texte: 'Un prototype Figma pour tester et valider avec votre équipe.' },
    ],
  },
  temoignages: {
    titre: 'Témoignages',
    intro: 'Vous avez travaillé avec moi\u00a0? Racontez votre expérience en quelques mots.',
    bouton: 'Laisser un avis',
    precedent: 'Avis précédent',
    suivant: 'Avis suivant',
    avis: 'Avis',
    exemple: '',
    message: 'Bonjour Joël, voici mon avis sur notre collaboration\u00a0: ',
  },
  contact: {
    delai: 'Réponse sous 24 à 48 h, ou écrivez-moi directement sur WhatsApp.',
    donnees: 'En envoyant ce formulaire, vous acceptez que vos données soient utilisées uniquement pour répondre à votre demande.',
  },
}

const en: TextesDesigner = {
  communs: {
    titrePage: 'Joël BODJRENOU | Web & mobile UI/UX designer, Cotonou',
    menu: { ...textes.en.menu, liens: textes.en.menu.liens.filter((l) => l.id !== 'offres') },
    accueil: {
      ...textes.en.accueil,
      badge: 'UI/UX & Product Design',
      titre: 'UI/UX Designer for web, mobile & SaaS',
      accroche: 'I design simple, effective experiences that help businesses perform better, in Benin and abroad.',
      projets: 'View my projects',
    },
    projetsRecents: {
      titreDegrade: 'My recent',
      titreSuite: 'projects',
      intro:
        'Discover a selection of my latest UI/UX design work, where each project reflects my attention to detail, my creativity and my passion for unique user experiences.',
      voir: 'Website',
    },
    competences: {
      titre: 'My skills',
      intro: 'A blend of creativity and technique to design intuitive and engaging interfaces.',
    },
    apropos: {
      titre: 'About me',
      texte:
        'Passionate about technology since a young age, I care as much about what users experience as about the code that makes it possible. This dual approach lets me combine creativity, attention to detail and an understanding of needs, to design interfaces that are beautiful, useful and feasible.',
      points: [
        'Over 3 years of experience creating web and mobile interfaces.',
        'Graduated in Computer Systems & Software from UATM Gasa-Formation in Benin.',
        'Varied interfaces: health, farming, education, food and e-commerce.',
        'Designs thought through by a developer, so they are ready to build.',
      ],
    },
    projets: {
      ...textes.en.projets,
      intro: 'An overview of my UI/UX design work, combining creativity, usability and attention to detail.',
      voir: 'Website',
      liste: decrire('en', {
        agriboussole:
          "Guidance interface for farming entrepreneurs in Benin, Senegal and Côte d'Ivoire. The journey takes them from a short quiz to the support organisation that fits, on computer and phone alike.",
        prunelle:
          'Management interface for a pharmacy. The dashboard sums up stock, alerts and daily sales, and recording a sale stays within reach at all times for the team at the counter.',
        agenda:
          'Mobile planner for doctors and healthcare staff. The interface guides them in choosing their work cycle, then clearly shows their on-call shifts, duties and days off.',
        signal:
          'Citizen platform designed like a news feed. Each report brings together text, photo or voice note, location and progress in a single card that is easy to read and comment on.',
        joelstore:
          'Online store interface. Catalogue filtered by category, consistent product cards, cart and favourites always visible in the header, with light and dark modes.',
        aktwifi:
          'Admin dashboard for a wifi zone. Four indicators, a search and filters are enough to find a connection in a dense table that stays readable.',
        restaurant:
          'Website of a Beninese restaurant. A warm identity puts the dishes forward and leads visitors to order, with the final step on WhatsApp.',
        eleves:
          'School management interface for the head of a school. Students, classes, streams and payments share the same navigation and tables, so it is quick to learn.',
        contacts:
          'Contact management interface. Adding, searching, sorting and favourites fit on one screen, with a message that guides users while the list is still empty.',
      }),
    },
    offres: {
      ...textes.en.offres,
      titre: 'Design offers',
      intro: 'Clear designs, ready for development. Pick an offer: a pre-filled email opens so we can talk.',
      sujetEmail: 'Design offer: {offre}',
      liste: [
        {
          titre: 'Landing page',
          prix: 'From €120',
          description: 'To launch a product, an event or an offer with a clear page that makes people want to act.',
          points: [
            'Figma design for desktop and mobile',
            'Structure built for conversion',
            'Layout of your copy',
            '2 rounds of changes',
            'Delivered in 3 to 5 days',
          ],
          vedette: false,
        },
        {
          titre: 'Business website',
          prix: 'From €350',
          description: 'For a small business, hotel, firm or association that wants to present itself professionally.',
          points: [
            'Desktop and mobile designs',
            'Style guide: colours, typography, buttons',
            'Clickable prototype',
            '3 rounds of changes',
            'Developer-ready files',
          ],
          vedette: true,
        },
        {
          titre: 'Web or mobile app',
          prix: 'Custom quote',
          description: 'For a startup or a digital product: an app designed end to end, from the idea to the final screens.',
          points: [
            'User journeys and wireframes',
            'High-fidelity screens',
            'Design system',
            'Interactive prototype',
            'Handover and follow-up with developers',
          ],
          vedette: false,
        },
      ],
    },
    quiSuisJe: {
      titre: 'Who am I?',
      texte: 'UI/UX designer passionate about creating intuitive, beautiful and functional digital experiences.',
      chiffres: [
        { valeur: '3+ years', texte: 'Experience in digital design and development' },
        { valeur: 'UI/UX', texte: 'Design of web and mobile interfaces' },
        { valeur: 'Full Stack', texte: 'From design to launch, with React, Tailwind CSS and Laravel' },
        { valeur: '4.9/5', texte: 'Average satisfaction of my projects and collaborations' },
      ],
    },
    contact: {
      ...textes.en.contact,
      intro: "Got an idea, a project or just want to talk? Contact me and let's build unique digital experiences together.",
      types: ['Web design', 'Mobile design', 'Website redesign', 'Web & mobile design'],
    },
    pied: {
      ...textes.en.pied,
      texte: 'UI/UX designer passionate about creating intuitive and beautiful digital experiences on web and mobile.',
      domaines: [
        'UI/UX design (Figma)',
        'Prototyping & responsive design',
        'Web integration (HTML, CSS, Tailwind, React)',
        'Mobile app design',
      ],
    },
  },
  discuter: "Let's discuss your project",
  resultats: 'Results',
  competences: ['Figma', 'UI/UX', 'Wireframes', 'Prototyping', 'Web & mobile design', 'Responsive design', 'Tailwind CSS', 'shadcn/ui'],
  designTitre: 'Design choices',
  design: {
    agriboussole:
      'The home page answers a single question and offers two clear actions: identify your phase or explore organisations. Steps are numbered, green evokes farming and the AI assistant is always one click away.',
    prunelle:
      'A fixed side menu and four indicators show the state of the pharmacy at a glance. "New sale", the most frequent action, sits at the top of the screen. Blue and turquoise stay sober and evoke healthcare.',
    agenda:
      'Setup goes step by step: profession, cycle, then start date. Users have nothing to calculate, and the calendar visually separates each type of day. The interface is designed first for the phone, checked between two shifts.',
    signal:
      'The feed uses gestures people already know: react, comment, locate, share. Voice notes let people take part without writing, and a status label shows whether the problem is pending, in progress or resolved.',
    joelstore:
      'Every card follows the same order: category, image, name, price, then purchase. Purple is reserved for actions and the active filter, which guides the eye. Loading, errors and empty lists each have their own display.',
    aktwifi:
      'Each indicator has its own colour and icon so it is recognised without being read. Search and filters sit right above the table, and statuses appear as coloured labels.',
    restaurant:
      'Warm, appetising red and orange go with a large photo of a dish. The "Order" button stands out in the menu and WhatsApp access stays visible, so ordering takes a few clicks.',
    eleves:
      'A dark side menu separates navigation from content, shown on a light background. Actions are repeated in the same place on each row, and deletion is in red to prevent mistakes.',
    contacts:
      'Green is reserved for the main action, "New contact". Three counters sum up the list, import and export tools are grouped, and the empty screen explains what to do instead of staying blank.',
  },
  confiance: {
    titre: 'They trust me',
    intro: 'Brands, businesses and organisations I have worked with.',
    specialisations: 'Specialisations',
    liste: ['Business websites & landing pages', 'Mobile apps', 'Dashboards & SaaS', 'Design systems & prototypes'],
  },
  methode: {
    titre: 'How I work',
    intro: 'A clear process, from understanding the need to handover with developers.',
    etapes: [
      { titre: 'Understanding the need', texte: 'Brief, goals, technical constraints and target users.' },
      { titre: 'Research & structure', texte: 'User journeys, content, site structure and screen priorities.' },
      { titre: 'Wireframes', texte: 'Functional layout before visual styling.' },
      { titre: 'UI Design', texte: 'Light design system, components, states and responsive layouts.' },
      { titre: 'Prototype', texte: 'Clickable Figma prototype to validate before development.' },
      { titre: 'Delivery & follow-up', texte: 'Specs for developers, assets and adjustments after feedback.' },
    ],
  },
  services: {
    titre: 'Services',
    intro: 'What I can do for your product or your brand.',
    liste: [
      { titre: 'UI/UX Design', texte: 'Web and mobile interfaces focused on users and your goals.' },
      { titre: 'Mobile app design', texte: 'User journeys, screens, design system and prototype.' },
      { titre: 'Dashboards & SaaS', texte: 'Dense but readable: tables, filters, states and empty screens.' },
      { titre: 'Interactive prototype', texte: 'A Figma prototype to test and validate with your team.' },
    ],
  },
  temoignages: {
    titre: 'Testimonials',
    intro: 'Have you worked with me? Share your experience in a few words.',
    bouton: 'Leave a review',
    precedent: 'Previous review',
    suivant: 'Next review',
    avis: 'Review',
    exemple: 'Sample, not published',
    message: 'Hello Joël, here is my feedback on our collaboration: ',
  },
  contact: {
    delai: 'Reply within 24 to 48 hours, or write to me directly on WhatsApp.',
    donnees: 'By sending this form, you agree that your data will be used only to answer your request.',
  },
}

export const designer: Record<Langue, TextesDesigner> = { fr, en }
