import { useEffect, useRef } from 'react'
import { inView } from 'motion'
import { Plus } from 'lucide-react'
import { WhatsAppIcon } from '../components/SocialIcons'
import { whatsappUrl } from '../config/social'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Architecture } from '../components/Architecture'
import { MainServices } from '../components/MainServices'
import { About } from '../components/About'
import { Contact } from '../components/Contact'

const questions = [
  ['Como saber de qual serviço preciso?', 'Se você vai iniciar um negócio, comece pela abertura de empresa. Se a empresa já existe, pense no que motivou a dúvida. Uma mudança de endereço, por exemplo, é uma alteração empresarial. Já uma pendência cadastral é uma questão de regularização.'],
  ['Ainda estou planejando abrir uma empresa. Por onde começo?', 'Descreva o que pretende vender ou oferecer, em qual cidade vai atuar e se terá sócios. Se algum desses pontos ainda estiver em aberto, inclua essa dúvida na conversa.'],
  ['O que reunir para falar sobre regularização?', 'Identifique qual cadastro ou documento gerou a dúvida. Se recebeu uma comunicação, anote o órgão de origem, a data e o que foi solicitado.'],
  ['Como explicar minha dúvida sobre licenças e alvarás?', 'Informe a cidade, a atividade e como o negócio funciona no local. Por exemplo, diga se recebe clientes, armazena produtos ou faz entregas. Se já tem uma licença, indique se a dúvida é sobre renovação ou mudança na operação.'],
  ['Vou mudar o endereço ou a atividade da empresa. O que devo informar?', 'Descreva o que muda, o que permanece igual e quando pretende fazer a alteração. Se a mudança já aconteceu, informe a data e quais dados ainda estão desatualizados.'],
  ['Como apresentar uma dúvida fiscal ou tributária?', 'Identifique a operação que gerou a dúvida, como uma venda ou uma prestação de serviço. Indique o período e, se houver uma guia ou nota fiscal, explique qual informação você quer entender.'],
  ['Que tipo de questão posso levar à consultoria empresarial?', 'Você pode partir de uma decisão concreta, como abrir uma nova unidade ou ampliar as atividades da empresa. Conte quais opções está considerando e o que precisa esclarecer para decidir.'],
  ['Como organizar dúvidas sobre mais de um assunto?', 'Se a mudança de endereço também gerou uma dúvida sobre o alvará, por exemplo, mencione os dois assuntos juntos. Indique qual deles é mais urgente e se há uma data importante.'],
  ['Como preparar uma primeira conversa?', 'Descreva em poucas palavras a atividade da empresa, a situação atual e o que você já tentou resolver. Liste as perguntas mais importantes para você.'],
  ['Como entrar em contato?', 'O atendimento é exclusivo pelo WhatsApp. Na seção Contato, o botão “Falar pelo WhatsApp” indica se o canal está disponível.'],
]

export function Home() {
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const items = main.current?.querySelectorAll<HTMLElement>('#sobre > div, #servicos li')
    if (!items || !('IntersectionObserver' in window)) return
    return inView(items, (item) => {
      item.classList.add('revealed')
    }, { amount: 0.12 })
  }, [])

  return (
    <div id="inicio" className="min-h-screen bg-beige">
      <Header />
      <main ref={main}>
        <section className="hero overflow-hidden bg-primary text-beige">
          <div className="mx-auto grid max-w-7xl items-center px-5 pt-14 sm:px-12 lg:grid-cols-[55%_45%] lg:pt-0">
            <div className="lg:py-24">
              <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-champagne before:h-px before:w-12 before:bg-gold">Luana Costa</p>
              <h1 className="my-7 text-[clamp(2.15rem,5.3vw,4.6rem)] font-semibold leading-[1.13] tracking-[-0.05em]">
                Consultoria<br />Empresarial <br /><span className="font-serif font-normal italic tracking-tight text-champagne">e Regularização</span>
              </h1>
              <a href={whatsappUrl ?? '#contato'} className="mt-4 inline-flex items-center gap-3 rounded-full bg-champagne px-6 py-4 text-sm font-semibold text-primary hover:bg-beige">
                <WhatsAppIcon /> Atendimento pelo WhatsApp
              </a>
            </div>
            <Architecture />
          </div>
        </section>
        <About />
        <MainServices />
        <Contact />
        <section id="duvidas" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-12 lg:grid-cols-[40%_1fr] lg:py-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Dúvidas frequentes</h2>
          <div className="border-t border-champagne">
            {questions.map(([question, answer]) => (
              <details key={question} className="group border-b border-champagne">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 font-medium">
                  {question}
                  <Plus aria-hidden="true" className="shrink-0 text-gold-dark group-open:rotate-45" />
                </summary>
                <p className="pb-6 pr-6 text-secondary">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
