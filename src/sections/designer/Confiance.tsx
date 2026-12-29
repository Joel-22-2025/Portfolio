import TitreSection from '../../components/TitreSection'
import { designer } from '../../data/designer'
import { clients } from '../../data/portfolio'
import { useLangue } from '../../langue/contexte'

const Confiance = () => {
  const { langue } = useLangue()
  const { titre, intro, specialisations, liste } = designer[langue].confiance
  return (
    <section className="border-y border-gray-800/80 py-20">
      <div className="px-4">
        <TitreSection titre={<span className="texte-degrade">{titre}</span>}>{intro}</TitreSection>
      </div>

      {/* La liste est doublée pour défiler sans coupure ; la copie est ignorée des lecteurs d'écran. */}
      <div className="defilement mx-auto flex max-w-7xl overflow-hidden mask-x-from-90%">
        {[false, true].map((copie) => (
          <ul key={String(copie)} aria-hidden={copie} className="flex min-w-full shrink-0 justify-around gap-5 pr-5">
            {clients.map((nom) => (
              <li
                key={nom}
                className="holographique flex h-20 items-center rounded-xl px-6 font-tech font-semibold whitespace-nowrap text-gray-200"
              >
                {nom}
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="mt-16 px-4 text-center">
        <h3 className="mb-4 font-tech text-sm tracking-widest text-blue-300 uppercase">{specialisations}</h3>
        <ul className="flex flex-wrap justify-center gap-3">
          {liste.map((s) => (
            <li key={s} className="rounded-full border border-blue-500/50 bg-blue-950/80 px-4 py-2 text-sm font-medium">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Confiance
