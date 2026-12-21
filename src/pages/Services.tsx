import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { Header } from '../components/Header'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { filterServices, services } from '../config/services'

export function Services() {
  const [query, setQuery] = useState('')
  const [params, setParams] = useSearchParams()
  const category = services.find(group => group.category === params.get('categoria'))?.category ?? ''

  function setCategory(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('categoria', value)
    else next.delete('categoria')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const groups = filterServices(query, category)
  const count = groups.reduce((total, group) => total + group.items.length, 0)

  useEffect(() => {
    const original = document.title
    document.title = `Serviços | ${original}`
    return () => { document.title = original }
  }, [])

  return (
    <div id="inicio" className="min-h-screen bg-beige">
      <meta name="description" content="Consulte os serviços da Luana Costa por categoria, da constituição e alteração de empresas à emissão de notas fiscais, licenças e regularização." />
      <Header catalog />
      <main>
        <div className="bg-primary text-beige">
          <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-12 sm:pt-14 sm:pb-24">
            <a href="/" className="inline-flex items-center gap-2 text-sm text-champagne hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> Voltar ao início
            </a>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-6xl">Todos os serviços</h1>
            <p className="mt-4 text-beige">Busque pelo nome do serviço, pela sigla ou selecione uma categoria.</p>
          </div>
        </div>
        <div className="mx-auto -mt-10 max-w-7xl px-5 pb-16 sm:px-12">
          <search className="grid gap-5 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[1.4fr_1fr]">
            <label className="text-sm font-semibold">
              Buscar serviço
              <span className="relative mt-2 block">
                <Search aria-hidden="true" size={20} className="absolute top-4 left-4 text-gold-dark" />
                <input type="search" placeholder="Ex. MEI, alvará, CND" value={query}
                  onChange={event => setQuery(event.target.value)}
                  className="h-13 w-full rounded-xl border border-muted bg-white pr-4 pl-12 text-base font-normal" />
              </span>
            </label>
            <label className="min-w-0 text-sm font-semibold">
              Categoria
              <select value={category} onChange={event => setCategory(event.target.value)}
                className="mt-2 block h-13 w-full truncate rounded-xl border border-muted bg-white px-3 text-base font-normal">
                <option value="">Todas as categorias</option>
                {services.map(group => <option key={group.category}>{group.category}</option>)}
              </select>
            </label>
          </search>
          <div className="flex min-h-20 flex-wrap items-center justify-between gap-3 py-4 text-sm">
            <p role="status">{count === 1 ? '1 serviço encontrado' : `${count} serviços encontrados`}</p>
            {(query || category) && (
              <button type="button" className="cursor-pointer py-2 font-semibold underline underline-offset-4"
                onClick={() => { setQuery(''); setCategory('') }}>
                Limpar filtros
              </button>
            )}
          </div>
          {!count && <p className="rounded-2xl bg-white p-8">Tente outra palavra ou selecione todas as categorias.</p>}
          <div className="space-y-6">
            {groups.map(group => (
              <section key={group.category} className="rounded-2xl border border-border bg-white px-5 py-6 sm:px-8">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{group.category}</h2>
                  <span aria-hidden="true" className="rounded-full bg-beige px-3 py-1 text-sm font-semibold">{group.items.length}</span>
                </div>
                <ul className="grid gap-x-10 md:grid-cols-2">
                  {group.items.map(item => (
                    <li key={item} className="flex gap-3 border-t border-border py-4 text-secondary before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-gold">
                      {item.replace(`${group.category} – `, '')}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
