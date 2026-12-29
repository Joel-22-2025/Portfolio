import { useEffect, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { identite } from '../data/portfolio'
import { useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

const Navbar = () => {
  const { t } = useLangue()
  const [ouvert, setOuvert] = useState(false)
  const [active, setActive] = useState('accueil')

  // La section active est celle qui traverse le milieu de l'écran.
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        const visible = entrees.find((e) => e.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => observateur.observe(s))
    return () => observateur.disconnect()
  }, [])

  const liens = t.menu.liens.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? 'true' : undefined}
      onClick={() => setOuvert(false)}
      className="lien-nav text-base font-medium whitespace-nowrap xl:text-sm"
    >
      {label}
    </a>
  ))

  const lienProfil = (
    <a
      href={estDesigner ? '/' : '/designer'}
      className="rounded-full border-2 border-violet-500 px-5 py-2 font-medium whitespace-nowrap text-violet-200 transition hover:bg-violet-500/25"
    >
      {estDesigner ? t.menu.profilDeveloppeur : t.menu.profilDesigner}
    </a>
  )

  return (
    <nav aria-label={t.menu.navigation} className="fixed top-0 z-50 w-full border-b border-gray-800 bg-black/70 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#accueil" className="texte-degrade font-tech text-xl font-bold whitespace-nowrap uppercase 2xl:text-2xl">
          {identite.nom}
        </a>

        <div className="hidden items-center gap-6 xl:flex 2xl:gap-8">{liens}</div>

        <div className="hidden items-center gap-3 text-sm xl:flex">
          {lienProfil}
          <a
            href="#contact"
            className="rounded-full border-2 border-blue-400 px-5 py-2 font-medium text-white transition hover:bg-linear-to-r hover:from-blue-500 hover:to-cyan-500"
          >
            {t.menu.contact}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? t.menu.fermer : t.menu.ouvrir}
          className="p-2 text-2xl xl:hidden"
        >
          {ouvert ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {ouvert && (
        <div
          id="menu-mobile"
          className="flex max-h-[calc(100svh-5rem)] flex-col items-center gap-5 overflow-y-auto border-t border-gray-800 bg-black/90 py-6 xl:hidden"
        >
          {liens}
          {lienProfil}
          <a href="#contact" onClick={() => setOuvert(false)} className="rounded-full border-2 border-blue-400 px-6 py-2">
            {t.menu.contact}
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
