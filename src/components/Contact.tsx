import { whatsappUrl } from '../config/social'
import { WhatsAppIcon } from './SocialIcons'

const buttonStyle = 'inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-6 py-4 text-sm font-semibold text-primary'

export function Contact() {
  const label = (
    <>
      <WhatsAppIcon />
      Falar pelo WhatsApp
    </>
  )

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="bg-primary text-beige">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-12 md:flex-row md:items-center md:justify-between lg:py-24">
        <div>
          <p className="mb-5 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-champagne before:h-px before:w-12 before:bg-gold">
            Contato
          </p>
          <h2 id="contato-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Vamos conversar?
          </h2>
          <p className="mt-4">Nosso atendimento é exclusivo pelo WhatsApp.</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 text-center">
          {whatsappUrl ? (
            <a className={`${buttonStyle} hover:bg-beige`} href={whatsappUrl}>{label}</a>
          ) : (
            <>
              <button type="button" disabled aria-describedby="contato-status" className={`${buttonStyle} cursor-not-allowed`}>
                {label}
              </button>
              <p id="contato-status" className="text-sm text-champagne">Disponível em breve</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
