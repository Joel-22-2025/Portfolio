import type { Langue } from '../data/textes'
import { useLangue } from '../langue/contexte'

const langues: { code: Langue; nom: string }[] = [
  { code: 'fr', nom: 'Français' },
  { code: 'en', nom: 'English' },
]

const ChoixLangue = () => {
  const { langue, changer, t } = useLangue()
  return (
    <div
      role="group"
      aria-label={t.menu.langue}
      className="fixed right-3 bottom-5 z-40 flex gap-2 rounded-full border border-[#5773ff]/40 bg-nuit/90 px-3 py-2 md:right-5 md:bottom-10"
    >
      {langues.map(({ code, nom }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={nom}
          aria-pressed={langue === code}
          onClick={() => changer(code)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium uppercase transition ${
            langue === code ? 'bg-linear-to-r/srgb from-cyan-600 to-blue-600 text-white' : 'text-gray-400 hover:text-cyan-300'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

export default ChoixLangue
