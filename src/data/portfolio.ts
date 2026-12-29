// Données communes aux deux langues : coordonnées, liens, images, technologies.
// Les textes (français et anglais) sont dans textes.ts.
import agenda from '../assets/projets/agenda.webp'
import agriboussole from '../assets/projets/agriboussole.webp'
import aktwifi from '../assets/projets/aktwifi.webp'
import contacts from '../assets/projets/contacts.webp'
import eleves from '../assets/projets/eleves.webp'
import food from '../assets/projets/food.webp'
import joelstore from '../assets/projets/joelstore.webp'
import prunelle from '../assets/projets/prunelle.webp'
import signal from '../assets/projets/signal.webp'
import type { CleProjet, Langue } from './textes'

export const identite = {
  nom: 'Joël BODJRENOU',
  nomComplet: 'Fènou Mahuton Joël BODJRENOU',
  email: 'fenoujoelbodjrenou@gmail.com',
  telephone: '+229 01 46 09 57 97',
  telephoneLien: 'tel:+2290146095797',
  cv: '/CV_Joel_BODJRENOU.pdf',
  whatsapp: 'https://wa.me/2290146095797',
}

export const reseaux = [
  { type: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61570974422665' },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bodjrenou-f%C3%A8nou-mahuton-jo%C3%ABl-81bb16309/',
  },
  { type: 'github', label: 'GitHub', url: 'https://github.com/Joel-22-2025' },
  { type: 'whatsapp', label: 'WhatsApp', url: identite.whatsapp },
] as const

export type Projet = {
  cle: CleProjet
  image: string
  /** Absent : le projet n'est pas accessible publiquement. */
  lien?: string
  /** Maquette Figma publique : le bouton n'apparaît que si le lien est renseigné. */
  figma?: string
  technologies: string[]
}

export const projetsRecents: Projet[] = [
  {
    cle: 'agriboussole',
    image: agriboussole,
    lien: 'https://agri-boussole.vercel.app/',
    technologies: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Tailwind CSS', 'PWA'],
  },
  {
    cle: 'prunelle',
    image: prunelle,
    lien: 'https://laprunelle-tan.vercel.app/',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Recharts', 'jsPDF'],
  },
  {
    cle: 'agenda',
    image: agenda,
    lien: 'https://planning-liard-rho.vercel.app/',
    technologies: ['Next.js', 'TypeScript', 'IndexedDB', 'Tailwind CSS', 'PWA'],
  },
]

export const projets: Projet[] = [
  { cle: 'signal', image: signal, technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'] },
  {
    cle: 'joelstore',
    image: joelstore,
    lien: 'https://produit-store-three.vercel.app/',
    technologies: ['React', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind CSS'],
  },
  {
    cle: 'aktwifi',
    image: aktwifi,
    technologies: ['React', 'JavaScript', 'Firebase', 'Tailwind CSS'],
  },
  {
    cle: 'restaurant',
    image: food,
    lien: 'https://dayane-food.vercel.app/',
    technologies: ['HTML', 'CSS', 'JavaScript', 'WhatsApp', 'Vercel'],
  },
  { cle: 'eleves', image: eleves, technologies: ['React', 'Laravel', 'API REST'] },
  {
    cle: 'contacts',
    image: contacts,
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS'],
  },
]

export const competences = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3',
  'Laravel', 'PHP', 'API REST', 'Firebase', 'MySQL', 'PostgreSQL', 'SQLite',
  'Flutter', 'WordPress', 'Git & GitHub', 'Vercel', 'Figma',
]

// --- Profil designer (page /designer) ---

const parCle = (...cles: CleProjet[]) => cles.map((cle) => [...projetsRecents, ...projets].find((p) => p.cle === cle)!)

export const projetsRecentsDesigner = parCle('agriboussole', 'prunelle', 'joelstore')
export const projetsDesigner = parCle('restaurant', 'aktwifi', 'agenda', 'signal', 'eleves', 'contacts')

export const clients = [
  'Niyi Expertise', 'La Prunelle de Dieu', 'Dayane Food', 'Fondation Fɛ́nú', 'IBETHEL', 'AKT WIFI',
]

export type Temoignage = {
  texte: Record<Langue, string>
  /** Nombre d'étoiles, de 1 à 5. */
  note: number
  auteur: Record<Langue, string>
  projet: Record<Langue, string>
  /** Texte de démonstration : visible avec `npm run dev`, jamais sur le site publié. */
  exemple?: boolean
}

/** Avis réels, publiés avec l'accord de leur auteur. */
const avis: Temoignage[] = []

const exemples: Temoignage[] = [
  {
    texte: {
      fr: 'Joël a structuré notre parcours utilisateur et livré des maquettes prêtes pour l’équipe dev.',
      en: 'Joël structured our user journey and delivered designs ready for the dev team.',
    },
    note: 4,
    auteur: { fr: 'Département développement', en: 'Development department' },
    projet: { fr: 'Accompagnement UX/UI', en: 'UX/UI support' },
    exemple: true,
  },
  {
    texte: {
      fr: 'Communication claire, itérations rapides, exactement ce qu’il nous fallait pour la refonte.',
      en: 'Clear communication, fast iterations, exactly what we needed for the redesign.',
    },
    note: 5,
    auteur: { fr: 'Département design', en: 'Design department' },
    projet: { fr: 'Design & prototype', en: 'Design & prototype' },
    exemple: true,
  },
]

export const temoignages = import.meta.env.DEV ? [...avis, ...exemples] : avis
