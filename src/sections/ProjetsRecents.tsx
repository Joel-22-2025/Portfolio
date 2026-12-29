import { FaArrowTrendUp, FaCube } from 'react-icons/fa6'
import Apparition from '../components/Apparition'
import ImageProjet from '../components/ImageProjet'
import LienProjet from '../components/LienProjet'
import Technologies from '../components/Technologies'
import TitreSection from '../components/TitreSection'
import { designer } from '../data/designer'
import { etudes } from '../data/etudes'
import { projetsRecents, projetsRecentsDesigner } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const ProjetsRecents = () => {
  const { t, langue } = useLangue()
  return (
    <section id="projets-recents" className="px-4 py-20">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <TitreSection
          titre={
            <>
              <span className="texte-degrade">{t.projetsRecents.titreDegrade}</span> {t.projetsRecents.titreSuite}
            </>
          }
        >
          {t.projetsRecents.intro}
        </TitreSection>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(estDesigner ? projetsRecentsDesigner : projetsRecents).map((projet, i) => (
            <Apparition key={projet.cle} delai={i * 100} className="h-full">
              <article className="holographique flex h-full flex-col gap-6 rounded-2xl p-6 transition duration-500 hover:scale-[1.03] sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-violet-600 text-2xl shadow-[-6px_-6px_20px_rgb(59_130_246/0.35)]">
                    <FaCube />
                  </div>
                  <h3 className="texte-degrade min-w-0 font-tech text-xl font-bold min-[360px]:text-2xl">
                    {t.projets.liste[projet.cle].titre}
                  </h3>
                </div>
                <p className="flex-1 text-gray-300">{t.projets.liste[projet.cle].description}</p>
                {estDesigner ? (
                  <div className="border-t border-gray-700/60 pt-4">
                    <h4 className="mb-2 text-xs tracking-wide text-emerald-400 uppercase">{designer[langue].resultats}</h4>
                    <ul className="space-y-2 text-sm text-gray-200">
                      {etudes[langue][projet.cle].points.slice(0, 2).map((point) => (
                        <li key={point} className="flex gap-2">
                          <FaArrowTrendUp className="mt-1 shrink-0 text-emerald-400" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Technologies liste={projet.technologies} />
                )}
                <ImageProjet projet={projet} className="rounded-xl" />
                <LienProjet projet={projet} label={t.projetsRecents.voir} />
              </article>
            </Apparition>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjetsRecents
