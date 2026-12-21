import { HeaderLogo } from './HeaderLogo'
import { ConsultantAccess } from './ConsultantAccess'

export function Header({ catalog = false }: { catalog?: boolean }) {
  return (
    <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-12">
      <HeaderLogo />
      <nav aria-label="Principal" className="flex w-full flex-wrap justify-between gap-3 font-heading text-sm font-semibold md:order-last md:gap-6 xl:order-none xl:w-auto xl:text-[15px]">
        <a className="hidden hover:underline sm:block" href="/#inicio">Início</a>
        <a className="hover:underline" href="/#sobre">Sobre</a>
        <a className="hover:underline" href="/servicos" aria-current={catalog ? "page" : undefined}>Serviços</a>
        <a className="hover:underline" href="#contato">Contato</a>
        <a className="hover:underline" href="/#duvidas">Dúvidas<span className="hidden sm:inline"> frequentes</span></a>
      </nav>
      <div className="flex w-full justify-center md:w-auto">
        <ConsultantAccess />
      </div>
    </header>
  )
}
