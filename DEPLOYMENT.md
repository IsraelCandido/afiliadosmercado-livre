# OfertaClick - Guia de Deploy e Configuração

## Visão Geral

OfertaClick é uma plataforma completa de marketing de afiliados construída com Next.js 15, TypeScript, Tailwind CSS, Prisma/Drizzle ORM, e autenticação via Manus OAuth.

## Arquitetura

### Frontend
- **Framework**: React 19 com Vite
- **Styling**: Tailwind CSS 4
- **Roteamento**: Wouter (lightweight router)
- **UI Components**: shadcn/ui
- **Estado**: tRPC + React Query

### Backend
- **Runtime**: Node.js
- **Framework**: Express 4
- **API**: tRPC 11
- **Banco de Dados**: MySQL com Drizzle ORM
- **Autenticação**: Manus OAuth + JWT

### Banco de Dados
- **Tabelas**: users, products, categories, banners, clicks, affiliates, flashOffers
- **Migrations**: Drizzle Kit

## Funcionalidades Implementadas

### Página Pública
- ✅ Header com navegação e busca
- ✅ Footer com links
- ✅ Home com banner hero, carrossel, seções de categorias
- ✅ Catálogo com filtros, busca e ordenação
- ✅ Página de detalhe do produto
- ✅ Página de categoria
- ✅ Contador regressivo para ofertas relâmpago
- ✅ Rastreamento de cliques
- ✅ Compartilhamento em redes sociais

### Painel Administrativo
- ✅ Dashboard com métricas
- ✅ Gráfico de cliques por período
- ✅ Proteção de acesso (admin only)
- 🔄 CRUD de produtos (API pronta, interface em desenvolvimento)
- 🔄 CRUD de categorias (API pronta, interface em desenvolvimento)
- 🔄 CRUD de banners (API pronta, interface em desenvolvimento)
- 🔄 Relatórios (em desenvolvimento)

### Área de Afiliados
- ✅ Dashboard com estatísticas pessoais
- ✅ Link personalizado para compartilhamento
- ✅ Código de afiliado único
- ✅ Exibição de comissões
- ✅ Botões de compartilhamento (WhatsApp, Facebook, Twitter)
- 🔄 Histórico de cliques (em desenvolvimento)

## Variáveis de Ambiente

O projeto usa as seguintes variáveis de ambiente (fornecidas automaticamente pelo Manus):

```
DATABASE_URL=mysql://user:password@host/database
JWT_SECRET=your-jwt-secret
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OWNER_OPEN_ID=owner-id
OWNER_NAME=Owner Name
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=api-key
VITE_FRONTEND_FORGE_API_KEY=frontend-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
```

## Deploy na Vercel

### Pré-requisitos
1. Conta na Vercel
2. Repositório GitHub com o código
3. Banco de dados MySQL (TiDB, PlanetScale, ou similar)

### Passos para Deploy

1. **Conectar repositório à Vercel**
   ```bash
   # Push seu código para GitHub
   git push origin main
   ```

2. **Configurar variáveis de ambiente na Vercel**
   - Vá para Project Settings → Environment Variables
   - Adicione todas as variáveis listadas acima

3. **Configurar Build**
   - Framework: Other
   - Build Command: `pnpm build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`

4. **Deploy**
   - Vercel detectará automaticamente e fará o deploy
   - Acesse seu site em `https://seu-projeto.vercel.app`

## Desenvolvimento Local

### Instalação

```bash
# Instalar dependências
pnpm install

# Configurar banco de dados
# Edite .env com suas credenciais MySQL
DATABASE_URL="mysql://user:password@localhost:3306/ofertaclick"

# Gerar migrations
pnpm drizzle-kit generate

# Aplicar migrations
pnpm drizzle-kit migrate
```

### Executar Localmente

```bash
# Modo desenvolvimento
pnpm dev

# Modo produção
pnpm build
pnpm start

# Testes
pnpm test
```

## Estrutura de Pastas

```
ofertaclick/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilities
│   └── public/            # Static files
├── server/                # Backend Express
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Database queries
│   └── _core/             # Framework files
├── drizzle/               # Database schema & migrations
├── shared/                # Shared types
└── storage/               # S3 helpers
```

## Padrões de Código

### tRPC Procedures
```typescript
// Public procedure
publicProcedure
  .input(z.object({ id: z.number() }))
  .query(async ({ input }) => {
    return await getProductById(input.id);
  });

// Protected procedure (requires login)
protectedProcedure
  .input(z.object({ name: z.string() }))
  .mutation(async ({ input, ctx }) => {
    // ctx.user is available
  });

// Admin procedure (requires admin role)
adminProcedure
  .input(z.object({ ...}))
  .mutation(async ({ input, ctx }) => {
    // Only admin users can access
  });
```

### React Components
```typescript
// Use tRPC hooks for data fetching
const { data, isLoading } = trpc.products.list.useQuery();

// Use mutations for updates
const mutation = trpc.products.create.useMutation({
  onSuccess: () => {
    toast.success("Produto criado!");
  },
});

mutation.mutate({ title: "Novo Produto", ... });
```

## Segurança

- ✅ Autenticação via Manus OAuth
- ✅ JWT tokens para sessão
- ✅ Role-based access control (admin/user)
- ✅ Protected procedures no backend
- ✅ Input validation com Zod
- ✅ CORS configurado
- ✅ Variáveis de ambiente seguras

## Performance

- ✅ Lazy loading de imagens
- ✅ Code splitting automático
- ✅ Compressão de assets
- ✅ Cache de queries
- ✅ Otimização de bundle

## Monitoramento

- Logs disponíveis em `.manus-logs/`
- Métricas de performance no dashboard
- Alertas de erro automáticos

## Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do Manus
2. Consulte os logs em `.manus-logs/`
3. Abra uma issue no repositório

## Licença

MIT
