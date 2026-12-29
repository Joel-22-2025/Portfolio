import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from 'three'
import type { Object3D } from 'three'
import { estDesigner } from '../profil'

export type NomScene = 'accueil' | 'competences' | 'sphere'

type Animation = {
  objet: Object3D
  distance: number
  /** Réagit légèrement à la position de la souris. */
  parallaxe: boolean
  animer: (delta: number, temps: number) => void
  liberer: () => void
}

// Demi-hauteur visible à une distance de 1, pour une ouverture de 75°.
const DEMI_HAUTEUR = Math.tan((75 / 2) * (Math.PI / 180))
const RECUL = 8
const PROFONDEUR = { min: -7, max: 4 }
// Déborde un peu du cadre, pour que les bords restent remplis avec la parallaxe.
const MARGE = 1.3

const boucler = (v: number) => (v > 1 ? v - 2 : v < -1 ? v + 2 : v)

/**
 * Nuage qui occupe toujours toute la largeur et toute la hauteur du conteneur.
 * Chaque point est repéré par rapport au cadre (-1 à 1) à sa profondeur : il
 * ressort d'un côté quand il sort de l'autre, il n'y a donc jamais de zone vide.
 */
function creerParticules(
  nombre: number,
  taille: number,
  opacite: number,
  teintes: string[],
  vitesse: { x: number; y: number },
  camera: PerspectiveCamera,
) {
  const reperes = new Float32Array(nombre * 3)
  const positions = new Float32Array(nombre * 3)
  const couleurs = new Float32Array(nombre * 3)
  const palette = teintes.map((t) => new Color(t))

  for (let i = 0; i < nombre; i++) {
    reperes[i * 3] = Math.random() * 2 - 1
    reperes[i * 3 + 1] = Math.random() * 2 - 1
    reperes[i * 3 + 2] = PROFONDEUR.min + Math.random() * (PROFONDEUR.max - PROFONDEUR.min)
    palette[i % palette.length].toArray(couleurs, i * 3)
  }

  const geometrie = new BufferGeometry()
  const attribut = new BufferAttribute(positions, 3)
  geometrie.setAttribute('position', attribut)
  geometrie.setAttribute('color', new BufferAttribute(couleurs, 3))
  const matiere = new PointsMaterial({
    size: taille,
    vertexColors: true,
    transparent: true,
    opacity: opacite,
  })
  const objet = new Points(geometrie, matiere)
  objet.frustumCulled = false

  const animer = (delta: number) => {
    for (let i = 0; i < nombre * 3; i += 3) {
      const z = reperes[i + 2]
      const demiHauteur = (RECUL - z) * DEMI_HAUTEUR * MARGE
      const demiLargeur = demiHauteur * camera.aspect
      // Comme dans une rotation : l'avant et l'arrière glissent en sens opposés.
      const elan = z + 1.5
      reperes[i] = boucler(reperes[i] + (elan * vitesse.x * delta) / demiLargeur)
      reperes[i + 1] = boucler(reperes[i + 1] + (elan * vitesse.y * delta) / demiHauteur)
      positions[i] = reperes[i] * demiLargeur
      positions[i + 1] = reperes[i + 1] * demiHauteur
      positions[i + 2] = z
    }
    attribut.needsUpdate = true
  }

  return {
    objet,
    animer,
    liberer: () => {
      geometrie.dispose()
      matiere.dispose()
    },
  }
}

function creerAnimation(nom: NomScene, petitEcran: boolean, camera: PerspectiveCamera): Animation {
  if (nom === 'sphere') {
    const geometrie = new OctahedronGeometry(1, 3)
    const matiere = new MeshBasicMaterial({
      color: '#06b6d4',
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    })
    const objet = new Mesh(geometrie, matiere)
    return {
      objet,
      distance: 3,
      parallaxe: false,
      animer: (delta, temps) => {
        objet.rotation.x += delta * 0.3
        objet.rotation.y += delta * 0.6
        objet.scale.setScalar(1 + Math.sin(temps * 1.5) * 0.08)
      },
      liberer: () => {
        geometrie.dispose()
        matiere.dispose()
      },
    }
  }

  const rose = ['#e633d9', '#a81ce0', '#ff3d9e']
  const particules =
    nom === 'accueil'
      ? creerParticules(petitEcran ? (estDesigner ? 180 : 350) : estDesigner ? 450 : 900, 0.15, 0.9, estDesigner ? rose : ['#0df2f2', '#3380fa', '#9959ff'], { x: 0.16, y: 0.06 }, camera)
      : creerParticules(petitEcran ? 300 : 800, 0.12, 0.85, estDesigner ? rose : ['#00f2e6', '#4d4df2', '#9933f2'], { x: -0.14, y: 0.08 }, camera)

  return { ...particules, distance: RECUL, parallaxe: true }
}

/**
 * Monte une scène dans `conteneur` et renvoie la fonction de nettoyage.
 * Le rendu s'arrête quand la scène sort de l'écran ou que l'onglet est caché ;
 * si l'internaute demande moins d'animations, l'image reste fixe.
 */
export function monterScene(conteneur: HTMLElement, nom: NomScene): () => void {
  const scene = new Scene()
  const camera = new PerspectiveCamera(75, 1, 0.1, 100)
  const rendu = new WebGLRenderer({ alpha: true, antialias: true })
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const { objet, distance, parallaxe, animer, liberer } = creerAnimation(nom, window.innerWidth < 768, camera)
  scene.add(objet)
  camera.position.z = distance

  const toile = rendu.domElement
  toile.style.cssText = 'display:block;width:100%;height:100%'
  conteneur.appendChild(toile)

  const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)')
  const souris = { x: 0, y: 0 }
  let visible = false
  let image = 0
  let precedent = 0

  const dessiner = () => rendu.render(scene, camera)

  const boucle = (maintenant: number) => {
    // Le delta est plafonné pour éviter un saut au retour sur la page.
    const delta = Math.min((maintenant - precedent) / 1000, 0.05)
    precedent = maintenant
    animer(delta, maintenant / 1000)
    if (parallaxe) {
      camera.position.x += (souris.x * 0.8 - camera.position.x) * delta * 2
      camera.position.y += (-souris.y * 0.8 - camera.position.y) * delta * 2
      camera.lookAt(0, 0, 0)
    }
    dessiner()
    image = requestAnimationFrame(boucle)
  }

  const actualiser = () => {
    cancelAnimationFrame(image)
    if (!visible || document.hidden) return
    if (mouvementReduit.matches) return dessiner()
    precedent = performance.now()
    image = requestAnimationFrame(boucle)
  }

  const suivreSouris = (e: PointerEvent) => {
    souris.x = (e.clientX / window.innerWidth) * 2 - 1
    souris.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  const taille = new ResizeObserver(() => {
    const { clientWidth: l, clientHeight: h } = conteneur
    if (!l || !h) return
    rendu.setSize(l, h, false)
    camera.aspect = l / h
    camera.updateProjectionMatrix()
    animer(0, 0)
    dessiner()
  })
  const visibilite = new IntersectionObserver(([entree]) => {
    visible = entree.isIntersecting
    actualiser()
  })

  taille.observe(conteneur)
  visibilite.observe(conteneur)
  document.addEventListener('visibilitychange', actualiser)
  mouvementReduit.addEventListener('change', actualiser)
  if (parallaxe) window.addEventListener('pointermove', suivreSouris, { passive: true })

  return () => {
    cancelAnimationFrame(image)
    taille.disconnect()
    visibilite.disconnect()
    document.removeEventListener('visibilitychange', actualiser)
    mouvementReduit.removeEventListener('change', actualiser)
    window.removeEventListener('pointermove', suivreSouris)
    liberer()
    rendu.dispose()
    rendu.forceContextLoss()
    toile.remove()
  }
}
