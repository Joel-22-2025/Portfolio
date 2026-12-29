import { FaFacebook, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { reseaux } from '../data/portfolio'

const icones = { github: FaGithub, linkedin: FaLinkedin, facebook: FaFacebook, whatsapp: FaWhatsapp }

const Reseaux = ({ classeLien }: { classeLien: string }) => (
  <>
    {reseaux.map(({ type, label, url }) => {
      const Icone = icones[type]
      return (
        <a
          key={type}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={classeLien}
        >
          <Icone />
        </a>
      )
    })}
  </>
)

export default Reseaux
