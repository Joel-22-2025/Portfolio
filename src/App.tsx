import ChoixLangue from './components/ChoixLangue'
import { ToastProvider } from './components/ToastProvider'
import FournisseurLangue from './langue/FournisseurLangue'
import { estDesigner } from './profil'
import Accueil from './sections/Accueil'
import Apropos from './sections/Apropos'
import Competences from './sections/Competences'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Navbar from './sections/Navbar'
import Offres from './sections/Offres'
import Projets from './sections/Projets'
import ProjetsRecents from './sections/ProjetsRecents'
import QuiSuisJe from './sections/QuiSuisJe'
import Confiance from './sections/designer/Confiance'
import Methode from './sections/designer/Methode'
import Services from './sections/designer/Services'
import Temoignages from './sections/designer/Temoignages'

const App = () => (
  <FournisseurLangue>
    <ToastProvider>
      <Navbar />
      <main>
        <Accueil />
        {estDesigner && <Confiance />}
        <ProjetsRecents />
        <Competences />
        <Apropos />
        {/* La maquette designer présente les offres avant les projets. */}
        {estDesigner ? (
          <>
            <Methode />
            <Services />
            <Offres />
            <Projets />
            <Temoignages />
          </>
        ) : (
          <>
            <Projets />
            <Offres />
          </>
        )}
        <QuiSuisJe />
        <Contact />
      </main>
      <Footer />
      <ChoixLangue />
    </ToastProvider>
  </FournisseurLangue>
)

export default App
