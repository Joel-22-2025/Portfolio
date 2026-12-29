import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import Apparition from '../components/Apparition'
import Reseaux from '../components/Reseaux'
import TitreSection from '../components/TitreSection'
import { useToast } from '../components/ToastProvider'
import { identite } from '../data/portfolio'
import { designer } from '../data/designer'
import { textesDuProfil, useLangue } from '../langue/contexte'
import { estDesigner } from '../profil'

// Clé publique Web3Forms : elle est prévue pour être visible côté navigateur.
const CLE_WEB3FORMS = 'fc8dfaac-3181-49d3-b0f7-de7f7235486d'

const Champ = ({ id, label, children }: { id: string; label: string; children: ReactNode }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-200">
      {label}
    </label>
    {children}
  </div>
)

const Contact = () => {
  const { showToast } = useToast()
  const { t, langue } = useLangue()
  const [envoi, setEnvoi] = useState(false)

  const envoyer = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formulaire = e.currentTarget
    const champs = Object.fromEntries(new FormData(formulaire))
    setEnvoi(true)

    try {
      const reponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...champs,
          access_key: CLE_WEB3FORMS,
          subject: `Portfolio : ${champs.type_de_projet} – ${champs.name}`,
        }),
      })
      const resultat = await reponse.json()
      if (!resultat.success) throw new Error(resultat.message)
      formulaire.reset()
      showToast({ type: 'success', message: t.contact.succes })
    } catch {
      showToast({ type: 'error', message: t.contact.echec })
    } finally {
      setEnvoi(false)
    }
  }

  const infos = [
    { icone: <FaEnvelope />, label: t.contact.infoEmail, valeur: identite.email, lien: `mailto:${identite.email}` },
    { icone: <FaPhone />, label: t.contact.infoTelephone, valeur: identite.telephone, lien: identite.telephoneLien },
    { icone: <FaLocationDot />, label: t.contact.infoAdresse, valeur: t.contact.adresse },
  ]

  return (
    <section id="contact" className="px-4 py-20">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <TitreSection
          titre={
            <>
              <span className="texte-degrade">{t.contact.titreDegrade}</span> {t.contact.titreSuite}
            </>
          }
        >
          {t.contact.intro}
        </TitreSection>

        {estDesigner && (
          <div className="-mt-8 mb-12 text-center">
            <p className="mb-5 text-sm text-blue-200">{designer[langue].contact.delai}</p>
            <a
              href={identite.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-600"
            >
              <FaWhatsapp className="text-xl" /> WhatsApp
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <Apparition>
            <form onSubmit={envoyer} className="holographique space-y-6 rounded-3xl p-6 sm:p-8 md:p-12">
              <Champ id="name" label={t.contact.nom}>
                <input id="name" name="name" required autoComplete="name" placeholder={t.contact.nomExemple} className="champ" />
              </Champ>
              <Champ id="email" label={t.contact.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.contact.emailExemple}
                  className="champ"
                />
              </Champ>
              <Champ id="type_de_projet" label={t.contact.type}>
                <select id="type_de_projet" name="type_de_projet" required defaultValue="" className="champ">
                  <option value="" disabled>
                    {t.contact.typeChoix}
                  </option>
                  {/* La valeur envoyée reste en français, quelle que soit la langue du visiteur. */}
                  {t.contact.types.map((type, i) => (
                    <option key={type} value={textesDuProfil.fr.contact.types[i]}>
                      {type}
                    </option>
                  ))}
                </select>
              </Champ>
              <Champ id="message" label={t.contact.details}>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.contact.detailsExemple}
                  className="champ"
                />
              </Champ>
              {/* Piège à robots reconnu par Web3Forms */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
              <button
                type="submit"
                disabled={envoi}
                className="w-full rounded-xl bouton-degrade py-4 text-lg font-medium text-white transition hover:brightness-110 disabled:opacity-60"
              >
                {envoi ? t.contact.envoi : t.contact.envoyer}
              </button>
              {estDesigner && <p className="text-center text-sm text-gray-400">{designer[langue].contact.donnees}</p>}
            </form>
          </Apparition>

          <Apparition delai={100} className="space-y-6">
            <div className="rounded-xl border border-gray-700 bg-black p-6">
              <h3 className="texte-degrade mb-6 w-fit text-xl font-semibold">{t.contact.infos}</h3>
              <ul className="space-y-6">
                {infos.map(({ icone, label, valeur, lien }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      {icone}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-blue-400">{label}</p>
                      {lien ? (
                        <a href={lien} className="break-words text-gray-200 hover:text-white hover:underline">
                          {valeur}
                        </a>
                      ) : (
                        <p className="text-gray-200">{valeur}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-700 bg-black p-6">
              <h3 className="texte-degrade mb-2 w-fit font-tech text-xl font-bold">{t.contact.reseaux}</h3>
              <p className="mb-4 text-gray-300">{t.contact.reseauxTexte}</p>
              <div className="flex gap-3">
                <Reseaux classeLien="flex size-10 items-center justify-center rounded-full bg-gray-800 transition hover:bg-blue-600" />
              </div>
            </div>
          </Apparition>
        </div>
      </div>
    </section>
  )
}

export default Contact
