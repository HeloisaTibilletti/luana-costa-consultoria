# Site institucional da Luana Costa Consultoria Empresarial e Regularização

Trabalhe somente em site-institucional. Preserve o painel administrativo independente.
Execute npm ci para instalar pelo lockfile, npm run dev para desenvolver e npm run build para validar o TypeScript e gerar dist.

## Organização

Use React, TypeScript estrito e Vite. Prefira componentes funcionais em PascalCase e hooks com prefixo use.
Dentro de src, mantenha arquivos estáticos em assets, componentes reutilizáveis em components, estruturas compartilhadas em layouts e telas em pages.
Centralize rotas do React Router DOM em config/router.tsx e outras configurações em config.
Separe integrações em services, tipos compartilhados em types, hooks em hooks e funções puras em utils.

## Aparência e acessibilidade

Use Tailwind CSS v4 pelo plugin do Vite. Mantenha os tokens em src/index.css.
Use primary (#253127) e secondary (#41483E) para os verdes, gold (#B49A5D) e gold-dark (#80652E) para detalhes.
Use beige (#F3ECE4), champagne (#D9CFB5) e white (#FFFFFF) nas superfícies, border (#E5DCCF) nas bordas e muted (#646B5F) no texto secundário.
Preserve a composição sóbria, com espaços generosos, títulos em Plus Jakarta Sans e demais textos em Inter, servidas localmente pelo Fontsource.

Comece pelas telas pequenas. Confira contraste WCAG AA, navegação por teclado, foco visível e zoom. Evite dourado claro em texto sobre branco.
Use lucide-react com aria-hidden em ícones decorativos e nome acessível em botões com apenas ícone.
Respeite a preferência de movimento reduzido no Motion e nas transições CSS.

## Conteúdo e integração

Use português brasileiro, HTML semântico, um h1 por página e hierarquia lógica de títulos.
Defina título e descrição específicos por rota com conteúdo aprovado. Configure URLs canônicas quando o domínio for confirmado.
Na hospedagem, encaminhe rotas do navegador para index.html.
Não invente dados comerciais, depoimentos, informações da empresa, credenciais ou endpoints.

O n8n disponibilizará a API pública de serviços. Use createPublicApi de services/api.ts com a URL confirmada e valide as respostas conforme o contrato publicado.
Preveja estados de carregamento, erro e lista vazia. O PostgreSQL é compartilhado com o painel e deve permanecer fora do acesso direto do navegador.
Nunca inclua segredos no frontend, inclusive em variáveis VITE_*.
