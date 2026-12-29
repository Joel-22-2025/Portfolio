import { FaChartLine, FaHandPointer, FaMobileScreenButton, FaPenNib } from 'react-icons/fa6'
import Apparition from '../../components/Apparition'
import TitreSection from '../../components/TitreSection'
import { designer } from '../../data/designer'
import { useLangue } from '../../langue/contexte'

const icones = [FaPenNib, FaMobileScreenButton, FaChartLine, FaHandPointer]

const Services = () => {
  const { langue } = useLangue()
  const { titre, intro, liste } = designer[langue].services
  return (
    <section className="border-t border-gray-800/80 px-4 py-20">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <TitreSection titre={<span className="texte-degrade">{titre}</span>}>{intro}</TitreSection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {liste.map((service, i) => {
            const Icone = icones[i]
            return (
              <Apparition key={service.titre} delai={i * 100} className="h-full">
                <article className="holographique h-full rounded-2xl p-6">
                  <span className="mb-5 flex size-12 items-center justify-center rounded-lg bg-blue-500/20 text-xl text-blue-300">
                    <Icone />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold">{service.titre}</h3>
                  <p className="text-sm text-gray-400">{service.texte}</p>
                </article>
              </Apparition>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
