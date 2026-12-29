import { FaCode, FaMagnifyingGlass, FaMobileScreen, FaPalette, FaPenRuler, FaSitemap } from 'react-icons/fa6'
import Apparition from '../../components/Apparition'
import TitreSection from '../../components/TitreSection'
import { designer } from '../../data/designer'
import { useLangue } from '../../langue/contexte'

const icones = [FaMagnifyingGlass, FaSitemap, FaPenRuler, FaPalette, FaMobileScreen, FaCode]

const Methode = () => {
  const { langue } = useLangue()
  const { titre, intro, etapes } = designer[langue].methode
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <TitreSection titre={<span className="texte-degrade">{titre}</span>}>{intro}</TitreSection>
        <Apparition>
          <ol className="holographique grid gap-8 rounded-3xl p-6 sm:p-10 md:grid-cols-2 md:gap-x-12">
            {etapes.map((etape, i) => {
              const Icone = icones[i]
              return (
                <li key={etape.titre} className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-lg">
                    <Icone />
                  </span>
                  <div>
                    <p className="text-sm text-blue-300">0{i + 1}</p>
                    <h3 className="mb-1 font-semibold">{etape.titre}</h3>
                    <p className="text-sm text-gray-400">{etape.texte}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Apparition>
      </div>
    </section>
  )
}

export default Methode
