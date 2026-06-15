# Festival Internacional de Cinema Universitário - TODO

## Infraestrutura & Banco de Dados
- [x] Estender schema.ts com tabelas: Filmes, Universidades, Edições, Premiações, Avaliações, Favoritos, MediaKits, Alumni
- [x] Implementar procedures tRPC para CRUD de filmes, universidades e edições
- [x] Configurar autenticação de membros com roles (user, admin)
- [x] Criar helpers de query no server/db.ts

## Página Inicial (Home)
- [x] Hero section cinematográfico com vídeo/imagem de fundo impactante
- [x] Destaques das últimas edições do festival
- [x] Chamada para inscrições (CTA principal)
- [x] Seção de estatísticas globais (países, universidades, filmes)
- [x] Navegação global elegante (header + footer)

## Catálogo de Filmes
- [x] Página de listagem com grid responsivo
- [x] Filtros avançados: País, Idioma, Universidade, Gênero, Ano de Edição
- [x] Busca por título e sinopse
- [ ] Paginação ou infinite scroll
- [x] Cards de filme com thumbnail, título, diretor, universidade

## Player Imersivo
- [x] Página de detalhe do filme (/filme/[id])
- [x] Reprodutor de vídeo embarcado
- [ ] Sistema de avaliação técnica (Luz, Som, Montagem) - 1 a 5 estrelas
- [ ] Botão de favoritar (persistir em banco)
- [x] Botões de compartilhamento (Web Share API para WhatsApp, Instagram)
- [x] Exibição de metadados (diretor, universidade, país, idioma, duração)

## Perfis de Universidades
- [x] Página de listagem de universidades parceiras
- [x] Perfil individual por universidade (/universidade/[id])
- [ ] Mapa interativo (Google Maps) mostrando localização global
- [x] Lista de filmes produzidos pela universidade
- [x] Informações institucionais (nome, país, cidade, departamento)

## Hub de Edições Históricas
- [x] Página de listagem de edições (/edicoes)
- [x] Página de detalhe por edição (/edicao/[ano])
- [x] Trailer oficial embarcado
- [ ] Lista de premiados por categoria
- [x] Download de catálogo em PDF
- [ ] Brandbook visual da edição (cores, tema)

## Área de Membros
- [ ] Dashboard de membro autenticado (/meu-perfil)
- [ ] Edição de perfil pessoal (nome, email, foto)
- [ ] Lista de filmes favoritos
- [ ] Histórico de avaliações realizadas
- [ ] Estatísticas pessoais (filmes assistidos, avaliações)

## Press Room
- [ ] Página de imprensa (/imprensa)
- [ ] Repositório de Media Kits por edição
- [ ] Download em lote de materiais (fotos, logos, press releases)
- [ ] Formulário de contato para jornalistas
- [ ] Clipping de notícias sobre o festival

## Loja de Merchandising
- [ ] Página de loja (/loja)
- [ ] Integração com Printful API (ou similar)
- [ ] Catálogo de produtos (camisetas, posters, canecas, etc.)
- [ ] Carrinho de compras
- [ ] Checkout com pagamento (Stripe)
- [ ] Rastreamento de pedidos

## Radar de Talentos (Alumni)
- [ ] Página de alumni (/alumni)
- [ ] Perfil individual de ex-participante (/alumni/[id])
- [ ] Histórico de participações no festival
- [ ] Projetos atuais e carreira profissional
- [ ] Links para redes sociais e portfólio
- [ ] Sistema de busca por nome/projeto

## Painel Executivo (Investidores)
- [ ] Página de investidores (/investidores)
- [ ] Dashboard com métricas de alcance (países, universidades, visualizações)
- [ ] Gráficos de crescimento anual
- [ ] Oportunidades de patrocínio
- [ ] One-Pager executivo em PDF
- [ ] FAQ interativo
- [ ] Formulário de contato para parceiros

## Design & UX
- [ ] Definir paleta de cores sofisticada (dark mode, alto contraste)
- [ ] Tipografia refinada (Google Fonts)
- [ ] Componentes UI consistentes (buttons, cards, modals)
- [ ] Responsividade Mobile First
- [ ] Animações suaves e elegantes
- [ ] Acessibilidade (WCAG 2.1)

## Testes & Otimizações
- [ ] Testes unitários (vitest) para procedures críticas
- [ ] Testes de integração para fluxos de usuário
- [ ] Otimização de performance (lazy loading, cache)
- [ ] SEO básico (meta tags, structured data)
- [ ] Verificação de acessibilidade

## Deployment & Entrega
- [ ] Criar checkpoint final
- [ ] Documentação de uso
- [ ] Guia de administração
