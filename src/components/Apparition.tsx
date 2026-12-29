import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string; delai?: number }

/** Fait apparaître son contenu quand il entre à l'écran. */
const Apparition = ({ children, className = '', delai = 0 }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return
        setVisible(true)
        observateur.disconnect()
      },
      { threshold: 0.1 },
    )
    if (ref.current) observateur.observe(ref.current)
    return () => observateur.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delai}ms` }}
      className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
        visible ? '' : 'translate-y-12 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Apparition
