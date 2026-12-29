import { FaPen } from 'react-icons/fa6'
import CarouselAvis from '../../components/CarouselAvis'
import TitreSection from '../../components/TitreSection'
import { designer } from '../../data/designer'
import { identite, temoignages } from '../../data/portfolio'
import { useLangue } from '../../langue/contexte'

const Temoignages = () => {
  const { langue } = useLangue()
  const { titre, intro, bouton, message } = designer[langue].temoignages
  return (
    <section className="border-t border-gray-800/80 bg-black/40 px-4 py-20 text-center">
      <TitreSection titre={<span className="texte-degrade">{titre}</span>}>{intro}</TitreSection>
      {temoignages.length > 0 && <CarouselAvis />}
      <a
        href={`${identite.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-violet-500 px-6 py-3 font-medium transition hover:bg-violet-500/20"
      >
        <FaPen /> {bouton}
      </a>
    </section>
  )
}

export default Temoignages
