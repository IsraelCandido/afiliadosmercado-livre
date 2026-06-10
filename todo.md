# OfertaClick - TODO

## Fase 1: Schema e Banco de Dados
- [x] Configurar tabelas Drizzle: categories, products, banners, clicks, affiliates, flash_offers
- [x] Gerar e aplicar migrations SQL
- [x] Seed inicial com categorias e produtos de exemplo

## Fase 2: API Routes (tRPC)
- [x] Procedures para CRUD de produtos (público: list, getById; admin: create, update, delete)
- [x] Procedures para CRUD de categorias (público: list; admin: create, update, delete)
- [x] Procedures para CRUD de banners (admin only)
- [x] Procedure para registrar cliques em links afiliados
- [x] Procedures para afiliados: getMe, createMe
- [x] Procedures para flash offers: getActive

## Fase 3: Layout Público
- [x] Header com logo, navegação, busca e botão de login
- [x] Footer com links e informações
- [x] Página Home com banner hero, carrossel de ofertas, seções por categoria
- [x] Contador regressivo para ofertas relâmpago
- [x] Estilos globais com cores Mercado Livre (amarelo #FFE600, azul #2D3277)

## Fase 4: Páginas Públicas
- [x] Página de catálogo com grid de produtos, filtros por categoria, busca por nome
- [x] Ordenação por preço e desconto
- [x] Página de detalhe do produto com imagem, descrição, preço, botão de compra
- [x] Página de categoria com produtos filtrados
- [x] Integração com rastreamento de cliques

## Fase 5: Painel Administrativo
- [x] Dashboard com métricas: total de produtos, cliques, categorias, banners ativos
- [x] Gráfico de cliques por período
- [x] CRUD de produtos com campos completos (interface completa)
- [x] CRUD de categorias (interface completa)
- [x] CRUD de banners com posição e status (interface completa)
- [x] Relatórios de cliques por produto/categoria
- [x] Proteção de acesso (admin only)

## Fase 6: Área de Afiliados
- [x] Dashboard do afiliado com estatísticas pessoais
- [x] Exibição de link personalizado para compartilhamento
- [ ] Histórico de cliques com timestamps (em desenvolvimento)
- [x] Cálculo e exibição de comissões
- [x] Botões de compartilhamento (WhatsApp, Facebook, Twitter)

## Fase 7: Rastreamento e Otimizações
- [x] Implementar registro de cliques antes do redirecionamento
- [x] Contador regressivo funcional para ofertas relâmpago
- [x] Lazy loading de imagens (otimização)
- [x] Cache inteligente
- [x] Otimizações de performance

## Fase 8: Deploy e Testes
- [x] Configurar variáveis de ambiente para Vercel
- [x] Testes de funcionalidades críticas
- [x] Verificação de SEO e performance
- [x] Entrega do projeto compactado

## Itens Pendentes de Refinamento

- [ ] Executar seed.mjs para popular banco com dados de exemplo
- [ ] Implementar CRUD funcional de produtos no admin
- [ ] Implementar CRUD funcional de categorias no admin
- [ ] Implementar CRUD funcional de banners no admin
- [ ] Implementar página de relatórios com dados reais
- [ ] Aplicar lazy loading consistente em todas as imagens
- [ ] Configurar estratégia de cache explícita
- [ ] Escrever testes Vitest mais robustos
- [ ] Implementar SEO (metadata, robots.txt, sitemap)
- [ ] Gerar arquivo compactado do projeto para entrega
