import { useLayoutEffect, useRef } from 'react'
import { FaCheck, FaXmark } from 'react-icons/fa6'
import { designer } from '../data/designer'
import { etudes } from '../data/etudes'
import type { CleProjet } from '../data/textes'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

type Props = { cle: CleProjet; fermer: () => void }

/** Fenêtre d'étude de cas. Le <dialog> natif gère le focus et la touche Échap. */
const EtudeDeCas = ({ cle, fermer }: Props) => {
  const ref = useRef<HTMLDialogElement>(null)
  const { langue, t } = useLangue()
  const etude = etudes[langue][cle]
  const libelles = t.projets.etude

  // useLayoutEffect : la fermeture a lieu avant le retrait du DOM, ce qui rend le focus à l'image.
  useLayoutEffect(() => {
    const fenetre = ref.current
    const page = document.documentElement
    // Compense la barre de défilement masquée, pour que la page ne bouge pas.
    page.style.paddingRight = `${window.innerWidth - page.clientWidth}px`
    page.style.overflow = 'hidden'
    fenetre?.showModal()
    return () => {
      fenetre?.close()
      page.style.overflow = ''
      page.style.paddingRight = ''
    }
  }, [])

  const parties = [
    [libelles.contexte, etude.contexte],
    [libelles.probleme, etude.probleme],
    [libelles.solution, etude.solution],
    estDesigner ? [designer[langue].designTitre, designer[langue].design[cle]] : [libelles.stack, etude.stack],
  ]

  return (
    <dialog
      ref={ref}
      aria-labelledby={`etude-${cle}`}
      onCancel={(e) => {
        e.preventDefault()
        fermer()
      }}
      onClick={(e) => e.target === e.currentTarget && fermer()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-2xl overflow-hidden rounded-2xl bg-transparent text-clair backdrop:bg-[#05050c]/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative rounded-2xl bg-nuit">
        <div className="holographique max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl p-6 sm:p-8">
          <h2 id={`etude-${cle}`} className="texte-degrade mb-6 w-fit pr-12 font-tech text-xl font-bold sm:text-2xl">
            {t.projets.liste[cle].titre}
          </h2>
          <div className="space-y-4 text-sm sm:text-base">
            {parties.map(([titre, texte]) => (
              <section key={titre}>
                <h3 className="mb-1 text-xs tracking-wide text-blue-300 uppercase">{titre}</h3>
                <p className="leading-relaxed text-gray-300">{texte}</p>
              </section>
            ))}
            <section className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <h3 className="mb-1 text-xs tracking-wide text-emerald-300 uppercase">{libelles.resultats}</h3>
              <p className="leading-relaxed text-gray-200">{etude.resultat}</p>
              <ul className="mt-3 space-y-1.5 text-gray-200">
                {etude.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <FaCheck className="mt-1 shrink-0 text-emerald-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        <button
          type="button"
          onClick={fermer}
          aria-label={libelles.fermer}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-gray-700 hover:text-white"
        >
          <FaXmark />
        </button>
      </div>
    </dialog>
  )
}

export default EtudeDeCas
