const common = [
  'MEI (Microempreendedor Individual)',
  'Simples Nacional - ME / EPP',
  'Lucro Presumido',
  'Lucro Real',
  'Entidades sem fins lucrativos - Igrejas',
  'Associações (esportivas, culturais, comunitárias etc.)',
  'ONGs / OSCIPs / Fundações',
  'Condomínios',
  'Cooperativas',
]

function corporate(action: 'Constituição' | 'Alteração' | 'Baixa') {
  const items = [
    ...common,
    action === 'Alteração' ? 'Fundações' : 'Fundações (via Ministério Público)',
    'Sindicatos / Entidades Classistas',
    'Partidos Políticos',
  ]
  if (action === 'Constituição') items.push('Filial')
  items.push('Filial de Empresa Estrangeira')
  if (action === 'Alteração') {
    items.push(
      'Inclusão ou retirada de Sócios',
      'Transformação (MEI para ME/LTDA)',
      'Enquadramento / Reenquadramento',
      'Cisão, Fusão, Incorporação',
    )
  }
  return { category: action, items: items.map(item => `${action} – ${item}`) }
}

export const services = [
  corporate('Constituição'),
  corporate('Alteração'),
  corporate('Baixa'),
  {
    category: 'Licenças e alvarás',
    items: [
      'Alvará de Localização e Funcionamento - Prefeitura (Emissão e Renovação)',
      'Licença de Publicidade - Prefeitura',
      'Licença do Corpo de Bombeiro - AVCB / CLCB',
      'Licença Ambiental - SEMA',
      'Licença Sanitária - VISA',
    ],
  },
  {
    category: 'Inscrições e cadastros',
    items: [
      'Inscrição Municipal (Prefeitura)',
      'Inscrição Estadual (SEFAZ)',
      'Cadastro de Produtor Rural (SEFAZ)',
      'Cadastros Comerciais e Bancários',
    ],
  },
  {
    category: 'Notas fiscais, tributos e sistemas',
    items: [
      'Emissão de Nota Fiscal Avulsa (NFA-e) e Nota de Mercadoria (NF-e) - SEFAZ',
      'Emissão de Nota Fiscal de Serviço (NFS-e) - www.nfse.gov.br',
      'Recálculos de Guias de Contribuição e Tributos em Geral (por Guia)',
      'Parametrização de Sistemas (Implantação e Manutenção)',
      'Classificação de Produtos - NCM (Manutenção de classificações)',
    ],
  },
  {
    category: 'Livro caixa e prestação de contas',
    items: [
      'Livro Caixa (Profissionais liberais, autônomos, titulares de cartório e leiloeiros)',
      'Livro Caixa Digital do Produtor Rural (LCDPR) - Anual',
      'Prestação de Contas de Produtor Rural (Semestral)',
    ],
  },
  {
    category: 'Regularização fiscal e certidões',
    items: [
      'Consulta Fiscal e emissão de Certidão Negativa de Débitos (CND)',
      'Regularização de pendências: débitos e omissões de declarações',
      'Regularize - Renegociar Dívida Ativa da União (PGFN)',
      'Refis - Programa de Recuperação Fiscal (Municipal, Estadual e Federal)',
    ],
  },
  {
    category: 'Licitações e arquivamento',
    items: [
      'Índices para Licitações',
      'Documentos de arquivamento obrigatório ou de interesse (Procuração, atas, acordos, comunicação, Balanço Patrimonial, Balanço de Resultado Econômico e outros atos - Junta Comercial)',
    ],
  },
]

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

export function filterServices(query: string, selected: string) {
  const words = normalize(query).trim().split(/\s+/)
  return services
    .filter(({ category }) => !selected || category === selected)
    .map(({ category, items }) => ({
      category,
      items: items.filter(item => {
        const name = normalize(item)
        return words.every(word => name.includes(word))
      }),
    }))
    .filter(group => group.items.length > 0)
}
