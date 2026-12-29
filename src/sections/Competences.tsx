import Fond3D from '../components/Fond3D'
import { designer } from '../data/designer'
import { competences } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const couleurs = [
  'bg-blue-950/80 border-blue-500/50',
  'bg-cyan-950/80 border-cyan-500/50',
  'bg-violet-950/80 border-violet-500/50',
]

const Competences = () => {
  const { t, langue } = useLangue()
  return (
    <section id="competences" className="relative flex min-h-[500px] items-center justify-center overflow-hidden px-4 py-20">
      <Fond3D scene="competences" className="absolute inset-0" />
      <div className="relative max-w-3xl text-center">
        <h2 className="texte-degrade mb-4 font-tech text-3xl font-bold md:text-4xl">{t.competences.titre}</h2>
        <p className="mb-8 text-base text-gray-300 md:text-lg">{t.competences.intro}</p>
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {(estDesigner ? designer[langue].competences : competences).map((c, i) => (
            <li
              key={c}
              className={`rounded-full border px-5 py-2 text-xs font-medium sm:px-6 sm:text-sm ${couleurs[i % couleurs.length]}`}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Competences
