import Fond3D from '../components/Fond3D'
import Reseaux from '../components/Reseaux'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'

const Footer = () => {
  const { t } = useLangue()
  return (
    <footer className="relative overflow-hidden border-t border-gray-800 px-4 pt-12 pb-24 md:pb-10">
      <div className="relative mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="texte-degrade mb-4 w-fit font-tech text-xl font-bold uppercase">{identite.nom}</p>
            <p className="mb-6 max-w-sm text-gray-400">{t.pied.texte}</p>
            <div className="flex gap-5 text-xl text-gray-400">
              <Reseaux classeLien="transition hover:text-white" />
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold">{t.pied.competences}</h2>
            <ul className="space-y-2 text-gray-400">
              {t.pied.domaines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold">{t.pied.navigation}</h2>
            <ul className="space-y-2 text-gray-400">
              {t.menu.liens.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} {identite.nomComplet}. {t.pied.droits}
        </p>
      </div>
      <Fond3D scene="sphere" className="absolute -right-10 -bottom-10 size-32 md:size-40" />
    </footer>
  )
}

export default Footer
