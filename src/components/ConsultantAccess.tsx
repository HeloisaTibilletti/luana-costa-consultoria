import { LockKeyhole } from 'lucide-react'

function getPanelUrl(value: string | undefined) {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.username || url.password) return
    const local = import.meta.env.DEV && ['localhost', '127.0.0.1'].includes(url.hostname)
    if (url.protocol === 'https:' || (local && url.protocol === 'http:')) {
      return url.href
    }
  } catch {
    return
  }
}

const panelUrl = getPanelUrl(import.meta.env.VITE_PAINEL_URL)

export function ConsultantAccess() {
  const style = 'inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-heading text-sm font-semibold text-beige'
  const label = (
    <>
      <LockKeyhole size={16} aria-hidden="true" className="text-champagne" />
      Área do consultor
    </>
  )

  return panelUrl ? (
    <a className={`${style} hover:bg-secondary`} href={panelUrl}>{label}</a>
  ) : (
    <button type="button" disabled title="Acesso ainda indisponível" className={`${style} cursor-not-allowed opacity-70`}>
      {label}
    </button>
  )
}
