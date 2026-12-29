import { FaBriefcase, FaCheck, FaTrophy } from 'react-icons/fa6'
import Apparition from '../components/Apparition'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'

const Apropos = () => {
  const { t } = useLangue()
  return (
    <section id="apropos" className="px-4 py-16">
      <div className="mx-auto grid max-w-7xl items-start gap-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Apparition>
          <h2 className="texte-degrade mb-4 w-fit font-tech text-3xl font-bold md:text-4xl">{t.apropos.titre}</h2>
          <p className="mb-8 text-gray-300">{t.apropos.texte}</p>
          <ul className="mb-8 space-y-4">
            {t.apropos.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-gray-300">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-cyan-500 to-blue-500 text-white">
                  <FaCheck />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href={identite.cv}
            download
            className="inline-block rounded-full border-2 border-blue-400 px-6 py-2 font-medium transition hover:border-violet-500 hover:bg-violet-500/20"
          >
            {t.accueil.cv}
          </a>
        </Apparition>

        <Apparition delai={100}>
          <div className="holographique rounded-3xl p-5 sm:p-6">
            <h2 className="texte-degrade mb-6 w-fit font-tech text-3xl font-bold md:text-4xl">{t.parcours.titre}</h2>
            <ol className="space-y-8">
              {t.parcours.etapes.map((etape) => (
                <li key={etape.titre + etape.lieu} className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gray-200 text-lg text-blue-600">
                    {etape.type === 'prix' ? <FaTrophy /> : <FaBriefcase />}
                  </span>
                  <div>
                    <h3 className="font-medium text-blue-400">{etape.titre}</h3>
                    <p className="mb-1 text-sm">
                      <span className="underline underline-offset-2">{etape.lieu}</span> • {etape.periode}
                    </p>
                    <p className="text-gray-300">{etape.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Apparition>
      </div>
    </section>
  )
}

export default Apropos
