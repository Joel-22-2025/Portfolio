import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Langue } from '../data/textes'
import { ContexteLangue, textesDuProfil } from './contexte'

const CLE = 'langue'

// Le stockage peut être bloqué (navigation privée) : on reste alors en français.
const lire = (): Langue => {
  try {
    return localStorage.getItem(CLE) === 'en' ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}

const FournisseurLangue = ({ children }: { children: ReactNode }) => {
  const [langue, setLangue] = useState<Langue>(lire)
  const t = textesDuProfil[langue]

  useEffect(() => {
    document.documentElement.lang = langue
    document.title = t.titrePage
  }, [langue, t])

  const changer = (nouvelle: Langue) => {
    setLangue(nouvelle)
    try {
      localStorage.setItem(CLE, nouvelle)
    } catch {
      // Le choix vaut alors seulement pour cette visite.
    }
  }

  return <ContexteLangue.Provider value={{ langue, changer, t }}>{children}</ContexteLangue.Provider>
}

export default FournisseurLangue
