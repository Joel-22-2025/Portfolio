import { useState } from 'react'
import type { Projet } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import EtudeDeCas from './EtudeDeCas'

/**
 * Capture du projet, toujours affichée en entier. Un clic ouvre l'étude de cas ;
 * le libellé apparaît au survol, et reste visible sur les écrans tactiles.
 */
const ImageProjet = ({ projet, className = '' }: { projet: Projet; className?: string }) => {
  const [ouverte, setOuverte] = useState(false)
  const { t } = useLangue()
  const titre = t.projets.liste[projet.cle].titre

  return (
    <>
      <button
        type="button"
        onClick={() => setOuverte(true)}
        aria-haspopup="dialog"
        aria-label={`${t.projets.etude.voir} : ${titre}`}
        className={`group/image relative block aspect-[21/10] w-full overflow-hidden bg-black/40 ${className}`}
      >
        <img
          src={projet.image}
          alt={`${t.projets.apercu} ${titre}`}
          loading="lazy"
          className="absolute inset-0 size-full object-contain"
        />
        <span className="absolute inset-0 flex items-center justify-center transition duration-300 group-hover/image:bg-black/55 group-focus-visible/image:bg-black/55 pointer-coarse:items-end pointer-coarse:justify-end pointer-coarse:p-2">
          <span className="rounded-full border border-white/25 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition duration-300 group-hover/image:opacity-100 group-focus-visible/image:opacity-100 pointer-coarse:px-3 pointer-coarse:py-1 pointer-coarse:text-xs pointer-coarse:opacity-100">
            {t.projets.etude.voir}
          </span>
        </span>
      </button>
      {ouverte && <EtudeDeCas cle={projet.cle} fermer={() => setOuverte(false)} />}
    </>
  )
}

export default ImageProjet
