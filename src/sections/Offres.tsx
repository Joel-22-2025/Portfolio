import { FaCheck, FaEnvelope } from 'react-icons/fa6'
import Apparition from '../components/Apparition'
import TitreSection from '../components/TitreSection'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'

const lienEmail = (sujet: string, corps: string, titre: string, prix: string) => {
  const remplir = (modele: string) => encodeURIComponent(modele.replace('{offre}', titre).replace('{prix}', prix))
  return `mailto:${identite.email}?subject=${remplir(sujet)}&body=${remplir(corps)}`
}

const Offres = () => {
  const { t } = useLangue()
  return (
    <section id="offres" className="border-t border-gray-800/80 px-4 py-20">
      <div className="mx-auto max-w-6xl sm:px-6 lg:px-8">
        <TitreSection titre={<span className="texte-degrade">{t.offres.titre}</span>}>{t.offres.intro}</TitreSection>

        <div className="grid gap-8 lg:grid-cols-3">
          {t.offres.liste.map((offre, i) => (
            <Apparition key={offre.titre} delai={i * 100} className="h-full">
              <article
                className={`holographique relative flex h-full flex-col rounded-2xl p-6 sm:p-8 ${offre.vedette ? 'border-blue-400!' : ''}`}
              >
                {offre.vedette && (
                  <span className="absolute -top-3 left-6 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold">
                    {t.offres.populaire}
                  </span>
                )}
                <h3 className="text-xl font-semibold">{offre.titre}</h3>
                <p className="texte-degrade mt-2 w-fit font-tech text-2xl font-bold">{offre.prix}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{offre.description}</p>
                <ul className="mt-6 mb-8 flex-1 space-y-2 text-sm">
                  {offre.points.map((point) => (
                    <li key={point} className="flex gap-2 text-gray-200">
                      <FaCheck className="mt-1 shrink-0 text-blue-400" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={lienEmail(t.offres.sujetEmail, t.offres.corpsEmail, offre.titre, offre.prix)}
                  className={`flex items-center justify-center gap-2 rounded-full border px-6 py-3 font-medium transition ${
                    offre.vedette
                      ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
                      : 'border-blue-400 text-blue-300 hover:bg-blue-500/20'
                  }`}
                >
                  <FaEnvelope /> {t.offres.choisir}
                </a>
              </article>
            </Apparition>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">{t.offres.note}</p>
      </div>
    </section>
  )
}

export default Offres
