import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { instagramUrl, linkedinUrl, whatsappUrl } from '../config/social'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons'

const channels = [
  { name: 'WhatsApp', url: whatsappUrl, Icon: WhatsAppIcon },
  { name: 'Instagram', url: instagramUrl, Icon: InstagramIcon },
  { name: 'LinkedIn', url: linkedinUrl, Icon: LinkedInIcon },
]

export function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-primary text-beige">
      <div className="mx-auto max-w-7xl px-5 sm:px-12">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:py-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-5">
              <span aria-hidden="true" className="rounded-t-full border border-gold px-4 pt-5 pb-3 pr-5 font-serif text-4xl tracking-[-0.14em] text-champagne">LC</span>
              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight">Luana Costa</p>
                <p className="mt-1 max-w-52 text-sm text-champagne">Consultoria Empresarial e Regularização</p>
              </div>
            </div>
          </div>
          <nav aria-label="Rodapé" className="flex flex-col items-start gap-3 text-sm">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Navegação</h2>
            <a className="hover:underline" href="/#sobre">Sobre a empresa</a>
            <a className="hover:underline" href="#servicos">Principais serviços</a>
            <a className="hover:underline" href="#contato">Contato</a>
            <a className="hover:underline" href="/#duvidas">Dúvidas frequentes</a>
          </nav>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Contato e redes sociais</h2>
            <p className="mb-4 text-sm">Atendimento exclusivo pelo WhatsApp.</p>
            <ul className="space-y-2">
              {channels.map(({ name, url, Icon }) => {
                const label = (
                  <>
                    <span className="rounded-full border border-gold/60 p-2.5 text-champagne"><Icon /></span>
                    {name}
                  </>
                )
                return (
                  <li key={name} className="text-sm">
                    {url ? (
                      <a href={url} className="inline-flex items-center gap-3 hover:underline">
                        {label}<ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="flex items-center gap-3">
                        {label}<span className="text-xs text-champagne">Em breve</span>
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-champagne/25 py-6 text-sm text-champagne">
          <p>© {new Date().getFullYear()} Luana Costa Consultoria Empresarial e Regularização</p>
          <a href="#inicio" className="flex items-center gap-3 hover:underline">
            Voltar ao início <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
