import { useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa6'
import { designer } from '../data/designer'
import { temoignages } from '../data/portfolio'
import { useLangue } from '../langue/contexte'

const fleche =
  'flex size-10 shrink-0 items-center justify-center rounded-full border border-gray-600 bg-gray-800 transition hover:border-blue-400 hover:bg-gray-700'

const CarouselAvis = () => {
  const { langue } = useLangue()
  const [actif, setActif] = useState(0)
  const libelles = designer[langue].temoignages
  const total = temoignages.length
  const plusieurs = total > 1
  const aller = (pas: number) => setActif((actif + pas + total) % total)

  return (
    <div className="mx-auto mb-10 max-w-3xl">
      <div className="flex items-center gap-3 sm:gap-8">
        {plusieurs && (
          <button type="button" onClick={() => aller(-1)} aria-label={libelles.precedent} className={fleche}>
            <FaChevronLeft />
          </button>
        )}
        {/* Les avis sont superposés : la hauteur est celle du plus long et ne change pas. */}
        <div aria-live="polite" className="grid min-w-0 flex-1">
          {temoignages.map(({ texte, note, auteur, projet, exemple }, i) => (
            <figure
              key={texte.fr}
              inert={i !== actif}
              className={`holographique col-start-1 row-start-1 flex flex-col rounded-2xl p-6 text-left transition-opacity duration-500 sm:p-8 ${
                i === actif ? '' : 'opacity-0'
              }`}
            >
              <div role="img" aria-label={`${note}/5`} className="mb-4 flex gap-1 text-xl">
                {[1, 2, 3, 4, 5].map((n) => (
                  <FaStar key={n} className={n <= note ? 'text-amber-400' : 'text-gray-600'} />
                ))}
              </div>
              <blockquote className="mb-5 flex-1 sm:text-lg">“{texte[langue]}”</blockquote>
              <figcaption>
                <span className="block font-semibold text-blue-300">{auteur[langue]}</span>
                <span className="text-sm text-gray-400">{projet[langue]}</span>
                {exemple && <span className="mt-2 block text-xs text-amber-300">{libelles.exemple}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {plusieurs && (
          <button type="button" onClick={() => aller(1)} aria-label={libelles.suivant} className={fleche}>
            <FaChevronRight />
          </button>
        )}
      </div>
      {plusieurs && (
        <div className="mt-4 flex justify-center">
          {temoignages.map(({ texte }, i) => (
            <button
              key={texte.fr}
              type="button"
              onClick={() => setActif(i)}
              aria-label={`${libelles.avis} ${i + 1}`}
              aria-current={i === actif}
              className="p-2"
            >
              <span className={`block size-2.5 rounded-full ${i === actif ? 'bg-cyan-400' : 'bg-gray-600'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CarouselAvis
