import { ArrowRight, ArrowUpRight, Building2, ClipboardCheck, FileBadge, ReceiptText, FilePenLine, MessagesSquare } from 'lucide-react'

const highlights = [
  {
    title: 'Abertura de empresas', icon: Building2, category: 'Constituição',
    description: 'Constituição de MEI, empresas, associações, cooperativas e filiais.',
  },
  {
    title: 'Regularização', icon: ClipboardCheck, category: 'Regularização fiscal e certidões',
    description: 'Consulta de pendências, emissão de certidões e renegociação de débitos.',
  },
  {
    title: 'Licenças e alvarás', icon: FileBadge, category: 'Licenças e alvarás',
    description: 'Alvarás de funcionamento e licenças ambientais, sanitárias e do Corpo de Bombeiros.',
  },
  {
    title: 'Fiscal e tributário', icon: ReceiptText, category: 'Notas fiscais, tributos e sistemas',
    description: 'Emissão de notas fiscais, recálculo de guias e classificação de produtos.',
  },
  {
    title: 'Alterações empresariais', icon: FilePenLine, category: 'Alteração',
    description: 'Entrada e saída de sócios, transformação de MEI e mudanças de enquadramento.',
  },
  {
    title: 'Consultoria empresarial', icon: MessagesSquare,
    description: 'Converse sobre as dúvidas e decisões da sua empresa pelo WhatsApp.',
  },
]

export function MainServices() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-12 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark before:h-px before:w-12 before:bg-gold">
              Áreas de atuação
            </p>
            <h2 id="servicos-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Principais serviços
            </h2>
          </div>
          <a href="/servicos" className="inline-flex items-center gap-4 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-beige hover:bg-secondary">
            Ver todos os serviços <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map(({ title, icon: Icon, description, category }) => (
            <li key={title}>
              <a
                href={category ? '/servicos?categoria=' + encodeURIComponent(category) : '#contato'}
                className={`group flex h-full flex-col rounded-2xl border p-6 motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 sm:p-8 ${
                  category ? 'border-border bg-white hover:border-gold' : 'border-primary bg-primary text-beige hover:bg-secondary'
                }`}
              >
                <span className={`mb-6 grid size-14 place-items-center rounded-t-full rounded-b-lg ${category ? 'bg-beige text-gold-dark' : 'bg-champagne text-primary'}`}>
                  <Icon aria-hidden="true" size={28} strokeWidth={1.5} />
                </span>
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className={`mt-3 mb-7 leading-relaxed ${category ? 'text-secondary' : 'text-beige'}`}>{description}</p>
                <span className={`mt-auto flex items-center justify-between gap-2 border-t pt-4 text-sm font-semibold ${category ? 'border-border text-gold-dark' : 'border-champagne/30 text-champagne'}`}>
                  {category ? 'Ver serviços' : 'Ir para contato'}
                  <ArrowUpRight size={19} aria-hidden="true" className="motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
