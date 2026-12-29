// Le site a deux pages : index.html (développeur) et designer.html (designer).
// Chacune annonce son profil sur la balise <html>, que le CSS utilise aussi pour les couleurs.
export const estDesigner = document.documentElement.dataset.profil === 'designer'
