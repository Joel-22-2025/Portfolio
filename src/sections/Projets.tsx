import Apparition from '../components/Apparition'
import ImageProjet from '../components/ImageProjet'
import LienProjet from '../components/LienProjet'
import Technologies from '../components/Technologies'
import TitreSection from '../components/TitreSection'
import { projets, projetsDesigner } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const Projets = () => {
  const { t } = useLangue()
  return (
    <section id="projets" className="px-4 py-20">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <TitreSection titre={t.projets.titre}>{t.projets.intro}</TitreSection>

        <Apparition className="mx-auto mb-10 max-w-3xl">
          <div className="holographique rounded-3xl p-5">
            <h3 className="texte-degrade mb-3 w-fit font-tech text-2xl font-bold md:text-3xl">{t.projets.noteTitre}</h3>
            <p className="text-gray-300 md:text-lg">{t.projets.note}</p>
          </div>
        </Apparition>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(estDesigner ? projetsDesigner : projets).map((projet, i) => (
            <Apparition key={projet.cle} delai={i * 100} className="h-full">
              <article className="holographique flex h-full flex-col overflow-hidden rounded-2xl transition duration-500 hover:scale-[1.03]">
                <ImageProjet projet={projet} />
                <div className="bg-linear-to-b from-black to-transparent px-6 pt-5">
                  <h3 className="mb-1 text-2xl font-bold">{t.projets.liste[projet.cle].titre}</h3>
                  <p className="text-sm text-violet-300">{t.projets.liste[projet.cle].categorie}</p>
                </div>
                <div className="flex flex-1 flex-col gap-5 px-6 pt-4 pb-6">
                  <p className="flex-1 text-gray-300">{t.projets.liste[projet.cle].description}</p>
                  {!estDesigner && <Technologies liste={projet.technologies} />}
                  <LienProjet projet={projet} label={t.projets.voir} />
                </div>
              </article>
            </Apparition>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projets
