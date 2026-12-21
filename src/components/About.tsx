export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-beige">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-12 lg:grid-cols-[40%_1fr] lg:py-24">
        <div>
          <p className="mb-5 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark before:h-px before:w-12 before:bg-gold">
            Sobre a empresa
          </p>
          <h2
            id="sobre-titulo"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Luana Costa
          </h2>
        </div>
        <div className="max-w-prose space-y-5 text-justify leading-relaxed text-secondary sm:text-lg lg:border-l lg:border-champagne lg:pl-10">
          <p>
            A Luana Costa Consultoria Empresarial e Regularização oferece
            soluções especializadas para empresas e empreendedores em diferentes
            etapas de sua trajetória, desde a constituição de novos negócios até
            a alteração e regularização de empresas já estabelecidas. Com uma
            atuação estratégica e personalizada, prestamos consultoria
            empresarial e orientação técnica em processos de licenciamento,
            obtenção de alvarás e questões fiscais e tributárias, auxiliando
            nossos clientes no cumprimento das exigências legais e
            administrativas. 
          </p>
          <p>
            Nosso propósito é simplificar processos,
            proporcionar segurança na tomada de decisões e contribuir para o
            desenvolvimento sustentável dos negócios, permitindo que cada
            empreendedor concentre seus esforços no que realmente importa: o
            crescimento de sua empresa.
          </p>
        </div>
      </div>
    </section>
  );
}
