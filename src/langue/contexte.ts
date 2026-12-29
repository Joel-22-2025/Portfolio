import { createContext, useContext } from 'react'
import { designer } from '../data/designer'
import { textes } from '../data/textes'
import type { Langue, Textes } from '../data/textes'
import { estDesigner } from '../profil'

/** Textes de la page affichée : ceux du profil designer remplacent les textes de même nom. */
export const textesDuProfil: Record<Langue, Textes> = estDesigner
  ? { fr: { ...textes.fr, ...designer.fr.communs }, en: { ...textes.en, ...designer.en.communs } }
  : textes

type Valeur = { langue: Langue; changer: (langue: Langue) => void; t: Textes }

export const ContexteLangue = createContext<Valeur>({ langue: 'fr', changer: () => {}, t: textesDuProfil.fr })

/** Textes du site dans la langue choisie par l'internaute. */
export const useLangue = () => useContext(ContexteLangue)
