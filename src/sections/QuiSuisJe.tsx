import photo from '../assets/photo-portrait.webp'
import Apparition from '../components/Apparition'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'

const QuiSuisJe = () => {
  const { t } = useLangue()
  return (
    <section className="px-4 py-20">
      <Apparition className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="holographique grid items-center gap-12 rounded-3xl p-6 sm:p-8 md:p-12 lg:grid-cols-2">
          <div>
            <h2 className="texte-degrade mb-6 w-fit font-tech text-3xl font-bold md:text-5xl">{t.quiSuisJe.titre}</h2>
            <p className="mb-8 text-lg text-gray-300 md:text-xl">{t.quiSuisJe.texte}</p>
            <dl className="grid gap-6 sm:grid-cols-2">
              {t.quiSuisJe.chiffres.map(({ valeur, texte }) => (
                <div key={valeur}>
                  <dt className="texte-degrade mb-2 w-fit font-tech text-2xl font-bold xl:text-3xl">{valeur}</dt>
                  <dd className="text-gray-400">{texte}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={photo}
            alt={`${t.accueil.portrait} ${identite.nom}`}
            width={465}
            height={599}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-70 rounded-md"
          />
        </div>
      </Apparition>
    </section>
  )
}

export default QuiSuisJe
