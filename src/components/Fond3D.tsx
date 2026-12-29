import { useEffect, useRef } from 'react'
import type { NomScene } from '../three/scenes'

type Props = { scene: NomScene; className?: string }

/** Décor Three.js, chargé à part pour ne pas retarder l'affichage du contenu. */
const Fond3D = ({ scene, className = '' }: Props) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let demonter: (() => void) | undefined
    let annule = false

    import('../three/scenes')
      .then(({ monterScene }) => {
        if (!annule && ref.current) demonter = monterScene(ref.current, scene)
      })
      .catch(() => {
        // Sans WebGL, le site reste complet : seul le décor manque.
      })

    return () => {
      annule = true
      demonter?.()
    }
  }, [scene])

  return <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />
}

export default Fond3D
