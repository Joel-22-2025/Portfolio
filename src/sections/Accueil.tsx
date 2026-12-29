import photo from '../assets/photo-ronde.webp'
import Fond3D from '../components/Fond3D'
import { designer } from '../data/designer'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const Accueil = () => {
  const { t, langue } = useLangue()
  return (
    <section id="accueil" className="relative flex min-h-svh items-center overflow-hidden px-4 pt-28 pb-16">
      <Fond3D scene="accueil" className="absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
        <div className="text-center lg:text-left">
          <div className="relative mb-6 inline-block">
            <div className="absolute -inset-1 rounded-xl bg-linear-to-r from-blue-500 via-violet-500 to-cyan-500 opacity-75 blur-sm" />
            <span className="relative block rounded-lg bg-black px-4 py-2 font-tech text-xs font-medium uppercase md:text-sm">
              {t.accueil.badge}
            </span>
          </div>

          <h1 className="mb-6 font-tech text-[1.7rem] leading-[1.12] font-bold sm:text-5xl xl:text-6xl">
            <span className="texte-degrade block uppercase lg:whitespace-nowrap">{identite.nom}</span>
            <span className={`block ${estDesigner ? 'mt-2 text-xl sm:text-3xl xl:text-4xl' : ''}`}>{t.accueil.titre}</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base text-gray-300 sm:text-lg md:text-xl lg:mx-0">{t.accueil.accroche}</p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              {...(estDesigner ? { href: '#projets' } : { href: identite.cv, download: true })}
              className="rounded-full bouton-degrade px-8 py-4 text-lg font-medium text-white transition duration-300 hover:scale-105"
            >
              {estDesigner ? t.accueil.projets : t.accueil.cv}
            </a>
            <a
              href={estDesigner ? '#contact' : '#projets'}
              className="rounded-full border-2 border-blue-400 bg-nuit/60 px-8 py-4 text-lg font-medium transition duration-300 hover:scale-105 hover:border-violet-500"
            >
              {estDesigner ? designer[langue].discuter : t.accueil.projets}
            </a>
          </div>
        </div>

        <div className="holographique mx-auto size-64 rounded-full p-5 sm:size-80 md:p-6 lg:size-88 xl:size-96">
          <img
            src={photo}
            alt={`${t.accueil.portrait} ${identite.nom}`}
            width={529}
            height={529}
            fetchPriority="high"
            className="size-full rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default Accueil
