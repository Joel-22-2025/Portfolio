import { FaArrowRight } from 'react-icons/fa6'
import type { Projet } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const LienProjet = ({ projet, label }: { projet: Projet; label: string }) => {
  const { t } = useLangue()
  if (estDesigner)
    return (
      <div className="flex items-center justify-between gap-4">
        {projet.figma && (
          <a
            href={projet.figma}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Figma : ${t.projets.liste[projet.cle].titre}`}
            className="rounded-full border border-blue-500 bg-blue-400/20 px-4 py-1 font-medium text-blue-300 transition hover:bg-blue-500 hover:text-white"
          >
            Figma
          </a>
        )}
        {projet.lien ? (
          <a
            href={projet.lien}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} : ${t.projets.liste[projet.cle].titre}`}
            className="group/lien ml-auto flex items-center gap-2 font-medium"
          >
            <span className="texte-degrade">{label}</span>
            <FaArrowRight className="text-[#ff007a] transition group-hover/lien:translate-x-1" />
          </a>
        ) : (
          <span className="ml-auto text-sm text-gray-400">{t.projets.prive}</span>
        )}
      </div>
    )

  return projet.lien ? (
    <a
      href={projet.lien}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} : ${t.projets.liste[projet.cle].titre}`}
      className="self-start rounded-full border border-blue-500 bg-blue-400/20 px-4 py-1 font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white"
    >
      {label}
    </a>
  ) : (
    <span className="self-start rounded-full border border-gray-600 px-4 py-1 text-sm text-gray-400">{t.projets.prive}</span>
  )
}

export default LienProjet
