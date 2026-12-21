import logo from '../assets/logo-luana-costa.jpg'

export function HeaderLogo() {
  return (
    <a href="/#inicio" className="flex items-center gap-3 rounded-sm sm:gap-4">
      <svg aria-hidden="true" viewBox="180 130 1170 910" className="w-20 shrink-0 overflow-hidden sm:w-28">
        <image href={logo} width="1600" height="1600" />
      </svg>
      <span className="flex flex-col gap-1.5">
        <span className="font-heading text-[1.65rem] leading-none font-semibold tracking-[-0.045em] sm:text-3xl">
          Luana Costa
        </span>
        <span className="text-[0.575rem] font-semibold tracking-[0.15em] text-gold-dark uppercase sm:text-[0.65rem]">
          Consultoria Empresarial
        </span>
      </span>
    </a>
  )
}
